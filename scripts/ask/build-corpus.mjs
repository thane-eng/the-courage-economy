#!/usr/bin/env node
/**
 * Builds the "Ask about the Courage Economy" source set from the Thane Corpus
 * markdown files and writes it ENCRYPTED to server/ask/corpus.generated.ts.
 *
 * This repo is public, and the source set includes full book text, so the
 * plain text must never be committed. The server decrypts it at runtime with
 * ASK_CORPUS_KEY (32-byte key, base64).
 *
 * Usage:
 *   ASK_CORPUS_KEY=... node scripts/ask/build-corpus.mjs "/path/to/Thane Corpus folder" [--report out.md]
 *   node scripts/ask/build-corpus.mjs --new-key      # prints a fresh key
 *
 * What goes in (and what stays out) is decided here and documented in
 * "analysis/Courage Economy chatbot plan.md" in the project files.
 */
import { createCipheriv, randomBytes } from "node:crypto";
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const OUT = join(here, "..", "..", "server", "ask", "corpus.generated.ts");

const args = process.argv.slice(2);
if (args.includes("--new-key")) {
  console.log(randomBytes(32).toString("base64"));
  process.exit(0);
}
const dir = args.find((a) => !a.startsWith("--"));
const reportIdx = args.indexOf("--report");
const reportPath = reportIdx >= 0 ? args[reportIdx + 1] : null;
const keyB64 = process.env.ASK_CORPUS_KEY?.trim();
if (!dir || !keyB64) {
  console.error(
    "Usage: ASK_CORPUS_KEY=... node scripts/ask/build-corpus.mjs <corpus dir> [--report file]",
  );
  process.exit(1);
}
const key = Buffer.from(keyB64, "base64");
if (key.length !== 32) throw new Error("ASK_CORPUS_KEY must be 32 bytes, base64");

const LINKS = {
  amazon: "https://www.amazon.com/dp/B0H9Y56TPG",
  substack: "https://thane.substack.com",
  youtube: "https://www.youtube.com/@thanebellomo",
  linkedin: "https://www.linkedin.com/in/thanebellomo/",
};

function readPart(prefix) {
  const name = readdirSync(dir).find((f) => f.startsWith(prefix) && f.endsWith(".md"));
  if (!name) throw new Error(`Missing corpus file starting with "${prefix}"`);
  return readFileSync(join(dir, name), "utf8").replace(/\r\n/g, "\n");
}

/** Split a part file into documents: "# Title" followed by a "*Source: ...*" line. */
function splitDocs(text) {
  const re = /^# (.+)\n\n\*Source: (.+?)\*\s*$/gm;
  const heads = [...text.matchAll(re)];
  return heads.map((m, i) => {
    const start = m.index + m[0].length;
    const end = i + 1 < heads.length ? heads[i + 1].index : text.length;
    const src = m[2];
    const modified = src.match(/modified (\d{4}-\d{2}-\d{2})/)?.[1] ?? "";
    return { title: m[1].trim(), source: src, modified, body: text.slice(start, end).trim() };
  });
}

/** Clean markdown/HTML noise and re-join hard-wrapped lines into paragraphs. */
function paragraphs(body) {
  const cleaned = body
    .replace(/<[^>]+>/g, " ")
    .replace(/\\([*_[\]#.\-&])/g, "$1")
    .replace(/\*\*/g, "")
    .replace(/^\s*#+\s*/gm, "")
    .replace(/^[ \t]*[-*][ \t]+/gm, "• ")
    .replace(/[ \t]+/g, " ");
  return cleaned
    .split(/\n\s*\n/)
    .map((p) =>
      p
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .join(p.includes("• ") ? "\n" : " ")
        .trim(),
    )
    .filter((p) => p && !/^\.{3,}|\.{6,}/.test(p) && !/^\|?[-| :]+\|?$/.test(p));
}

const WORDS = 320;
/** Pack paragraphs into passages of about WORDS words. */
function chunk(paras) {
  const out = [];
  let cur = [];
  let n = 0;
  for (const p of paras) {
    const w = p.split(/\s+/).length;
    if (n + w > WORDS * 1.3 && cur.length) {
      out.push(cur.join("\n\n"));
      cur = [];
      n = 0;
    }
    if (w > WORDS * 1.6) {
      // very long paragraph: split by sentences
      const sentences = p.match(/[^.!?]+[.!?]+["”’)]*\s*|[^.!?]+$/g) ?? [p];
      let buf = "";
      for (const s of sentences) {
        if ((buf + s).split(/\s+/).length > WORDS && buf) {
          out.push(buf.trim());
          buf = "";
        }
        buf += s;
      }
      if (buf.trim()) {
        cur.push(buf.trim());
        n += buf.split(/\s+/).length;
      }
      continue;
    }
    cur.push(p);
    n += w;
  }
  if (cur.length) out.push(cur.join("\n\n"));
  return out.filter((c) => c.split(/\s+/).length >= 25);
}

const passages = [];
const report = { included: [], excluded: [] };
function add(meta, texts, { core = false } = {}) {
  texts.forEach((text, i) => {
    passages.push({
      id: `${meta.part}-${passages.length}`,
      part: meta.part,
      kind: meta.kind,
      title: meta.title,
      date: meta.date || "",
      url: meta.url || "",
      section: texts.length > 1 ? `${i + 1}/${texts.length}` : "",
      core,
      text,
    });
  });
  report.included.push(
    `${meta.kind}: ${meta.title}${meta.date ? ` (${meta.date})` : ""} - ${texts.length} passages`,
  );
}
const skip = (what, why) => report.excluded.push(`${what} - ${why}`);

// ---------- 05 The Courage Economy (published book) ----------
{
  const text = readPart("Thane Corpus 05");
  const toc = new Map();
  for (const m of text.matchAll(/^Chapter (\d+):\s*(.+?)\s*\.+\s*\d+\s*$/gm))
    toc.set(Number(m[1]), m[2].trim());
  const parts = text.split(/^CHAPTER (\d+):\s*$/m);
  // parts[0] = front matter; then [num, body, num, body, ...]
  const front = parts[0].slice(
    parts[0].indexOf("Preface") > 0 ? parts[0].lastIndexOf("Preface") : 0,
  );
  add(
    {
      part: "05",
      kind: "Book",
      title: "The Courage Economy - Preface and Introduction",
      date: "2026",
      url: LINKS.amazon,
    },
    chunk(paragraphs(front)),
  );
  for (let i = 1; i < parts.length; i += 2) {
    const n = Number(parts[i]);
    let body = parts[i + 1];
    if (n === 20) {
      const refs = body.search(/^References\s*$/m);
      if (refs > 0) body = body.slice(0, refs);
    }
    add(
      {
        part: "05",
        kind: "Book",
        title: `The Courage Economy, Chapter ${n}: ${toc.get(n) ?? ""}`.trim(),
        date: "2026",
        url: LINKS.amazon,
      },
      chunk(paragraphs(body)),
    );
  }
}

// ---------- 07 The Courage to Lead (published essay collection) ----------
{
  const text = readPart("Thane Corpus 07");
  const doc = splitDocs(text)[0];
  const sections = doc.body.split(/^(#{2,4}) (.+)$/m);
  let currentTitle = "Introduction";
  let buf = sections[0];
  const flush = () => {
    const paras = paragraphs(buf);
    if (paras.join(" ").split(/\s+/).length > 60 && currentTitle !== "Table of Contents") {
      add(
        { part: "07", kind: "Book", title: `The Courage to Lead: ${currentTitle}`, date: "" },
        chunk(paras),
      );
    }
  };
  for (let i = 1; i < sections.length; i += 3) {
    const level = sections[i];
    const title = sections[i + 1].replace(/\\/g, "").trim();
    if (level === "####" || title === "Introduction") {
      flush();
      currentTitle = title;
      buf = sections[i + 2];
    } else {
      buf += "\n\n" + sections[i + 2];
    }
  }
  flush();
}

// ---------- 09 Framework: definitions only ----------
{
  const docs = splitDocs(readPart("Thane Corpus 09"));
  const keep = {
    The_Courage_Economy_Framework_2Pager: { core: true },
    The_Courage_Economy_Canonical_Framework_v1: {
      // Drop the scoring formula, instrument design, product/IP map and licensing notes.
      dropFrom: [/^###? Instrument Design/m, /^## 8\. Product and IP Map/m],
      dropTo: [/^### The Five Archetypes/m, null],
    },
    "Why Five Archetypes - The Structure of the Organizational Courage Index": {},
    OCI_Primer: {
      dropFrom: [/^\*\*HOW THE INSTRUMENT WORKS\*\*/m],
      dropTo: [/^\*\*THE FIVE PATTERNS\*\*/m],
    },
  };
  for (const d of docs) {
    const rule = keep[d.title];
    if (!rule) {
      skip(
        `09 ${d.title}`,
        "framework/product material not published (drafts, IP, pricing, instruments, calculator)",
      );
      continue;
    }
    let body = d.body;
    (rule.dropFrom ?? []).forEach((from, i) => {
      const a = body.search(from);
      if (a < 0) return;
      const toRe = rule.dropTo[i];
      const rest = body.slice(a + 1);
      const b = toRe ? rest.search(toRe) : -1;
      body = body.slice(0, a) + (b >= 0 ? rest.slice(b) : "");
    });
    body = body.replace(/^\*© Bellomo Leadership.*$/m, "");
    const title =
      {
        The_Courage_Economy_Framework_2Pager: "The Courage Economy Framework (summary)",
        The_Courage_Economy_Canonical_Framework_v1: "The Courage Economy Framework",
        OCI_Primer: "Organizational Courage Index primer",
      }[d.title] ?? d.title;
    add({ part: "09", kind: "Framework", title, date: "2026" }, chunk(paragraphs(body)), {
      core: !!rule.core,
    });
  }
}

// ---------- 04 Newsletter, Substack, 2026 articles ----------
{
  const OUT_04 = new Set([
    "April May Post Schedule",
    "Courage Economy - Notes 072726",
    "AI Detector Comparison",
  ]);
  for (const d of splitDocs(readPart("Thane Corpus 04"))) {
    if (OUT_04.has(d.title)) {
      skip(`04 ${d.title}`, "planning notes / drafts, not a published piece");
      continue;
    }
    const firstHeading = d.body
      .match(/^# (.+)$/m)?.[1]
      ?.replace(/[*\\]/g, "")
      .trim();
    const title = (firstHeading && firstHeading.length < 140 ? firstHeading : d.title).replace(
      /_/g,
      " ",
    );
    add(
      { part: "04", kind: "Newsletter/article", title, date: d.modified, url: LINKS.substack },
      chunk(paragraphs(d.body)),
    );
  }
}

// ---------- 02 LinkedIn articles (published only) ----------
{
  for (const d of splitDocs(readPart("Thane Corpus 02"))) {
    const pub = d.body.match(/^Published on (\d{4}-\d{2}-\d{2})/m)?.[1];
    if (!pub) {
      skip(`02 ${d.title}`, "never-published LinkedIn draft");
      continue;
    }
    const lines = d.body.split("\n");
    const createdLine = lines.findIndex((l) => l.startsWith("Created on"));
    const pubLine = lines.findIndex((l) => l.startsWith("Published on"));
    const before = lines
      .slice(0, createdLine)
      .map((l) => l.trim())
      .filter((l) => l && l !== "[]" && !/^The Courage Economy Transforming/.test(l));
    const titleLine = (before.at(-1) ?? d.title).replace(/^\[|\]$/g, "");
    const body = lines
      .slice(pubLine + 1)
      .join("\n")
      .replace(/^Thane Bellomo\s*$/m, "");
    add(
      {
        part: "02",
        kind: "LinkedIn article",
        title: titleLine.replace(/[*\\]/g, ""),
        date: pub,
        url: `https://www.linkedin.com/pulse/${d.title}/`,
      },
      chunk(paragraphs(body)),
    );
  }
}

// ---------- 03 LinkedIn posts (filtered) ----------
{
  const text = readPart("Thane Corpus 03");
  const posts = [
    ...text.matchAll(
      /^### LinkedIn post, (\d{4}-\d{2}-\d{2})\n([\s\S]*?)(?=^### LinkedIn post|(?![\s\S]))/gm,
    ),
  ];
  const TOPIC =
    /\b(lead\w*|leader\w*|culture|team\w*|feedback|courage\w*|lie|lies|lying|truth|honest\w*|organi[sz]ation\w*|HR|talent|manag\w*|employee\w*|struggle|trust|engag\w*|accountab\w*|conflict|performance|develop\w*|OD|workplace|executive\w*|CEO\w*|coach\w*|curio\w*|challenge|community|important work|psychological safety|silence|DEI|D&I|diversity|inclusion|candor|meeting\w*|promot\w*|hiring|hire|layoff\w*|work)\b/i;
  const OFF =
    /\b(trump|biden|kamala|obama|republican\w*|democrat\w*|maga|election|vote|voting|abortion|immigra\w*|church|jesus|pray\w*|bible|funeral|passed away|cancer|surgery|birthday|anniversary|my (wife|son|daughter|dad|father|mom|mother|kids|family)|happy (new year|holidays|thanksgiving|easter|mother's day|father's day)|merry christmas)\b/i;
  const PROMO =
    /(click here to tweet|bit\.ly|check it out|link in (the )?comments|register (here|now)|webinar|giveaway|discount code)/i;
  const seen = new Set();
  let kept = 0;
  for (const [, date, raw] of posts) {
    const body = raw
      .replace(/^"+|"+$/gm, "")
      .replace(/""/g, "")
      .trim();
    const key = body.slice(0, 200);
    if (seen.has(key)) {
      skip(`03 post ${date}`, "duplicate");
      continue;
    }
    seen.add(key);
    const words = body.split(/\s+/).length;
    const firstLine = body.split("\n")[0].slice(0, 70);
    if (OFF.test(body)) {
      skip(`03 post ${date}: "${firstLine}"`, "personal, political or religious");
      continue;
    }
    if (PROMO.test(body) && words < 60) {
      skip(`03 post ${date}: "${firstLine}"`, "promotion");
      continue;
    }
    if (!TOPIC.test(body) || words < 12) {
      skip(`03 post ${date}: "${firstLine}"`, words < 12 ? "too short" : "off topic");
      continue;
    }
    kept++;
    passages.push({
      id: `03-${passages.length}`,
      part: "03",
      kind: "LinkedIn post",
      title: `LinkedIn post, ${date}`,
      date,
      url: LINKS.linkedin,
      section: "",
      core: false,
      text: paragraphs(body).join("\n\n"),
    });
  }
  report.included.push(`LinkedIn posts: ${kept} of ${posts.length} kept`);
}

// ---------- 10 Podcasts and public bio ----------
{
  const IN_10 = {
    "The Courage Economy Podcast Ep7 Challenge": {
      kind: "Podcast",
      title: "The Courage Economy podcast, Episode 7: Challenge",
      url: LINKS.youtube,
    },
    "Trust Podcast": {
      kind: "Podcast",
      title: "The Courage Economy podcast: Trust",
      url: LINKS.youtube,
    },
    "The Courage Economy Episode 17 - The Show": {
      kind: "Podcast",
      title: "The Courage Economy podcast, Episode 17: The Show",
      url: LINKS.youtube,
    },
    Thane_Bellomo_Bio: { kind: "Bio", title: "About Thane Bellomo", url: "", core: true },
  };
  const seen = new Set();
  for (const d of splitDocs(readPart("Thane Corpus 10"))) {
    const m = IN_10[d.title];
    if (!m || seen.has(d.title)) {
      if (!m) skip(`10 ${d.title}`, "speaker notes, prep notes, old brand or a second bio");
      continue;
    }
    seen.add(d.title);
    add(
      { part: "10", kind: m.kind, title: m.title, date: d.modified, url: m.url },
      chunk(paragraphs(d.body)),
      { core: !!m.core },
    );
  }
}

for (const p of [
  "01 Essays",
  "06 The Courage Economy - Book Development Notes",
  "08 Teamwork",
  "11 Earlier Concept",
]) {
  skip(`Part ${p} (all)`, "not published / drafts / earlier concept");
}

// ---------- write encrypted output ----------
const payload = JSON.stringify({ builtAt: new Date().toISOString().slice(0, 10), passages });
const iv = randomBytes(12);
const cipher = createCipheriv("aes-256-gcm", key, iv);
const enc = Buffer.concat([cipher.update(payload, "utf8"), cipher.final()]);
const blob = Buffer.concat([iv, cipher.getAuthTag(), enc]).toString("base64");
writeFileSync(
  OUT,
  `// GENERATED by scripts/ask/build-corpus.mjs. Do not edit.\n// Encrypted (AES-256-GCM); decrypted at runtime with ASK_CORPUS_KEY.\nexport const CORPUS_BLOB =\n  ${JSON.stringify(blob)};\n`,
);
const words = passages.reduce((s, p) => s + p.text.split(/\s+/).length, 0);
console.log(`Wrote ${passages.length} passages (~${words.toLocaleString()} words) to ${OUT}`);
if (reportPath) {
  writeFileSync(
    reportPath,
    `# Ask the Courage Economy: source report (${new Date().toISOString().slice(0, 10)})\n\n${passages.length} passages, about ${words.toLocaleString()} words.\n\n## Included\n\n${report.included.map((l) => `- ${l}`).join("\n")}\n\n## Left out\n\n${report.excluded.map((l) => `- ${l}`).join("\n")}\n`,
  );
  console.log(`Report: ${reportPath}`);
}
