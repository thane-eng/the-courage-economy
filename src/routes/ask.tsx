import { createFileRoute } from "@tanstack/react-router";
import { ArrowUp, ArrowUpRight, LoaderCircle } from "lucide-react";
import { Fragment, useEffect, useRef, useState } from "react";
import { PageHero, PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/ask")({
  component: AskPage,
  head: () =>
    pageHead({
      title: "Ask about the Courage Economy",
      description:
        "Ask questions about The Courage Economy and Thane Bellomo's perspectives on leadership and organizational development. Answers cite his published work.",
      path: "/ask",
    }),
});

type Source = { n: number; title: string; kind: string; date: string; url: string };
type Turn =
  | { role: "user"; content: string }
  | { role: "assistant"; content: string; sources: Source[]; error?: boolean };

const STARTERS = [
  "What is the Lie Economy?",
  "What does Thane mean by Management Debt?",
  "How do I design productive struggle for my team?",
  "Why does Thane say training doesn't change culture?",
];

function AskPage() {
  const [turns, setTurns] = useState<Turn[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (turns.length) endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [turns, busy]);

  async function ask(question: string) {
    const q = question.trim();
    if (!q || busy) return;
    const next: Turn[] = [...turns, { role: "user", content: q }];
    setTurns(next);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: next
            .filter((t) => !(t.role === "assistant" && t.error))
            .map((t) => ({ role: t.role, content: t.content })),
        }),
      });
      if (!res.ok) {
        const err = (await res.json().catch(() => ({}))) as {
          statusMessage?: string;
          message?: string;
        };
        throw new Error(
          err.statusMessage || err.message || "Something went wrong. Please try again.",
        );
      }
      const data = (await res.json()) as { answer: string; sources: Source[] };
      setTurns([...next, { role: "assistant", content: data.answer, sources: data.sources }]);
    } catch (e) {
      setTurns([
        ...next,
        {
          role: "assistant",
          content: e instanceof Error ? e.message : "Something went wrong. Please try again.",
          sources: [],
          error: true,
        },
      ]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <PageShell>
      <PageHero eyebrow="Ask" title="Ask about the Courage Economy.">
        <p>
          Questions about the Lie Economy, Management Debt, productive struggle, or Thane&apos;s
          view of leadership and organizational development. Answers come from Thane&apos;s
          published books, articles, newsletters and podcasts, with sources.
        </p>
      </PageHero>

      <section className="bg-navy px-5 pb-24 sm:px-8">
        <div className="mx-auto max-w-3xl">
          {turns.length === 0 ? (
            <div className="flex flex-wrap gap-2">
              {STARTERS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => ask(s)}
                  className="rounded-sm border border-hairline px-4 py-2 text-left text-sm text-paper-dim transition-colors hover:border-gold/50 hover:text-paper"
                >
                  {s}
                </button>
              ))}
            </div>
          ) : (
            <ol className="space-y-8" aria-live="polite">
              {turns.map((t, i) => (
                <li key={i}>
                  {t.role === "user" ? (
                    <p className="font-display text-xl text-paper">{t.content}</p>
                  ) : (
                    <Answer turn={t} />
                  )}
                </li>
              ))}
              {busy ? (
                <li className="flex items-center gap-2 text-sm text-paper-dim">
                  <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />
                  Reading Thane&apos;s work…
                </li>
              ) : null}
            </ol>
          )}
          <div ref={endRef} />

          <form
            className="mt-10 flex items-end gap-3 border-t border-hairline pt-6"
            onSubmit={(e) => {
              e.preventDefault();
              void ask(input);
            }}
          >
            <label htmlFor="ask-input" className="sr-only">
              Your question
            </label>
            <textarea
              id="ask-input"
              value={input}
              onChange={(e) => setInput(e.target.value.slice(0, 600))}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  void ask(input);
                }
              }}
              rows={2}
              placeholder="Ask a question about the Courage Economy…"
              className="min-h-12 flex-1 resize-none rounded-sm border border-hairline bg-navy-deep px-4 py-3 text-body text-paper placeholder:text-muted focus:border-gold/60 focus:outline-none"
            />
            <Button type="submit" disabled={busy || !input.trim()} aria-label="Ask">
              <ArrowUp className="size-4" />
            </Button>
          </form>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            This is an AI assistant based on Thane Bellomo&apos;s published work, not Thane himself.
            It can make mistakes, so check the sources. Questions are logged without names to
            improve answers; please don&apos;t include personal details. For coaching or
            organizational work,{" "}
            <a href={LINKS.contact} className="underline decoration-gold">
              get in touch
            </a>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}

function Answer({ turn }: { turn: Extract<Turn, { role: "assistant" }> }) {
  const blocks = turn.content.split(/\n{2,}/).filter(Boolean);
  return (
    <div
      className={
        turn.error
          ? "text-body text-gold-bright"
          : "space-y-4 text-body leading-relaxed text-paper-dim"
      }
    >
      {blocks.map((b, i) =>
        /^\s*([-•*]|\d+\.)\s/.test(b) ? (
          <ul key={i} className="list-disc space-y-1 pl-5">
            {b
              .split("\n")
              .filter((l) => l.trim())
              .map((l, j) => (
                <li key={j}>{withCites(l.replace(/^\s*([-•*]|\d+\.)\s+/, ""))}</li>
              ))}
          </ul>
        ) : (
          <p key={i}>{withCites(b)}</p>
        ),
      )}
      {turn.sources.length ? (
        <div className="border-l border-goldline pl-4">
          <p className="eyebrow">Sources</p>
          <ol className="mt-2 space-y-1 text-sm">
            {turn.sources.map((s) => (
              <li key={s.n}>
                <span className="text-gold">[{s.n}]</span>{" "}
                {s.url ? (
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-paper hover:text-gold-bright"
                  >
                    {s.title}
                    <ArrowUpRight className="ml-0.5 inline size-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="text-paper">{s.title}</span>
                )}
                <span className="text-muted">
                  {" "}
                  · {s.kind}
                  {s.date ? `, ${s.date.slice(0, 4)}` : ""}
                </span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}

/** Render [n] citations as small gold markers and strip **bold** markdown. */
function withCites(text: string) {
  const parts = text.replace(/\*\*(.+?)\*\*/g, "$1").split(/(\[\d{1,2}\])/g);
  return parts.map((p, i) =>
    /^\[\d{1,2}\]$/.test(p) ? (
      <sup key={i} className="ml-0.5 text-xs text-gold">
        {p}
      </sup>
    ) : (
      <Fragment key={i}>{p}</Fragment>
    ),
  );
}
