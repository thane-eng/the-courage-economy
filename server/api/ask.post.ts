import Anthropic from "@anthropic-ai/sdk";
import { createError, defineEventHandler, getRequestIP, readBody } from "h3";
import { loadPassages } from "../ask/corpus";
import { coreBlock, RULES, sourcesBlock } from "../ask/prompt";
import { search } from "../ask/search";

type Turn = { role: "user" | "assistant"; content: string };

const MAX_QUESTION = 600;
const MAX_TURNS = 6;
const LIMIT_PER_HOUR = Number(process.env.ASK_LIMIT_PER_HOUR ?? 20);

// Best-effort per-instance rate limit. Serverless instances don't share memory,
// so the hard ceiling is the monthly spend limit set in the Anthropic Console.
const hits = new Map<string, number[]>();
function allow(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  if (recent.length >= LIMIT_PER_HOUR) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) hits.clear();
  return true;
}

let client: Anthropic | null = null;

export default defineEventHandler(async (event) => {
  const body = await readBody<{ messages?: Turn[] }>(event);
  const turns = (Array.isArray(body?.messages) ? body.messages : [])
    .filter(
      (t): t is Turn =>
        !!t && (t.role === "user" || t.role === "assistant") && typeof t.content === "string",
    )
    .slice(-MAX_TURNS)
    .map((t) => ({
      role: t.role,
      content: t.content.slice(0, t.role === "user" ? MAX_QUESTION : 2500),
    }));

  const last = turns.at(-1);
  if (!last || last.role !== "user" || !last.content.trim()) {
    throw createError({ statusCode: 400, statusMessage: "Ask a question" });
  }
  if (turns[0]?.role !== "user") turns.shift();

  const ip = getRequestIP(event, { xForwardedFor: true }) ?? "unknown";
  if (!allow(ip)) {
    throw createError({
      statusCode: 429,
      statusMessage: "Too many questions. Please try again later.",
    });
  }

  if (!process.env.ANTHROPIC_API_KEY?.trim()) {
    console.error("ask: ANTHROPIC_API_KEY is not set");
    throw createError({
      statusCode: 503,
      statusMessage: "The assistant is not available right now.",
    });
  }

  let passages;
  try {
    passages = loadPassages();
  } catch (err) {
    console.error("ask: could not load sources", err);
    throw createError({
      statusCode: 503,
      statusMessage: "The assistant is not available right now.",
    });
  }

  // Retrieve on the latest question plus the one before it, so follow-ups keep context.
  const userTurns = turns.filter((t) => t.role === "user");
  const query = userTurns
    .slice(-2)
    .map((t) => t.content)
    .join(" ");
  const found = search(passages, query, 8);
  const core = passages.filter((p) => p.core);

  const messages: Anthropic.Beta.BetaMessageParam[] = turns.map((t, i) =>
    i === turns.length - 1
      ? { role: "user", content: `${sourcesBlock(found)}\n\nVisitor question: ${t.content}` }
      : { role: t.role, content: t.content },
  );

  client ??= new Anthropic();
  let response: Anthropic.Beta.BetaMessage;
  try {
    response = await client.beta.messages.create({
      model: process.env.ASK_MODEL?.trim() || "claude-sonnet-5-5",
      max_tokens: 4000,
      betas: ["server-side-fallback-2026-07-01"],
      fallbacks: "default",
      output_config: { effort: "medium" },
      system: [
        { type: "text", text: RULES },
        { type: "text", text: coreBlock(core), cache_control: { type: "ephemeral" } },
      ],
      messages,
    });
  } catch (err) {
    if (err instanceof Anthropic.RateLimitError) {
      throw createError({
        statusCode: 429,
        statusMessage: "The assistant is busy. Please try again in a minute.",
      });
    }
    console.error(
      "ask: model error",
      err instanceof Anthropic.APIError ? `${err.status} ${err.message}` : err,
    );
    throw createError({
      statusCode: 502,
      statusMessage: "Something went wrong. Please try again.",
    });
  }

  if (response.stop_reason === "refusal") {
    return {
      answer:
        "I can't help with that one. I can answer questions about The Courage Economy and Thane's perspectives on leadership and organizational development.",
      sources: [],
    };
  }

  const answer = response.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .join("")
    .trim();

  // Return only the sources the answer cites, one entry per document, numbered in order of first use.
  const keyOf = (n: number) => `${found[n - 1].title}|${found[n - 1].date}`;
  const docs: number[] = []; // first passage index (1-based) for each cited document
  const docNumber = new Map<string, number>();
  for (const m of answer.matchAll(/\[(\d{1,2})\]/g)) {
    const n = Number(m[1]);
    if (n < 1 || n > found.length) continue;
    const key = keyOf(n);
    if (!docNumber.has(key)) {
      docs.push(n);
      docNumber.set(key, docs.length);
    }
  }
  const renumbered = answer
    .replace(/\[(\d{1,2})\]/g, (_all, d: string) => {
      const n = Number(d);
      return n >= 1 && n <= found.length ? `[${docNumber.get(keyOf(n))}]` : "";
    })
    .replace(/(\[\d{1,2}\])(?:\1)+/g, "$1");

  console.log(
    JSON.stringify({
      ask: true,
      q: last.content.slice(0, 300),
      cited: docs.length,
      in: response.usage.input_tokens,
      cache: response.usage.cache_read_input_tokens,
      out: response.usage.output_tokens,
    }),
  );

  return {
    answer: renumbered,
    sources: docs.map((n, i) => {
      const p = found[n - 1];
      return { n: i + 1, title: p.title, kind: p.kind, date: p.date, url: p.url };
    }),
  };
});
