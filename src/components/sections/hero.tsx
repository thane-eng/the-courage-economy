import { ArrowUpRight } from "lucide-react";
import { BookObject } from "@/components/book-object";
import { HeroProof } from "@/components/endorsement-rotator";
import { Button } from "@/components/ui/button";
import { LINKS, SITE } from "@/lib/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-16 lg:pt-20"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full bg-navy-mid/50 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
        <div>
          <p className="eyebrow">For nuclear and energy leadership teams</p>
          <h1 className="font-display mt-5 text-4xl leading-[1.1] tracking-tight text-balance text-paper sm:text-5xl">
            Most leadership teams discover the real problem after it has already cost them time, money, or people.
          </h1>
          <div className="rule-gold my-7" />
          <p className="max-w-xl text-lg leading-relaxed text-pretty text-paper-dim sm:text-xl">
            I help them get that information into the room while they can still do something about it.
          </p>
          <div className="rule-gold my-7" />
          <p className="max-w-xl text-base leading-relaxed text-paper-dim sm:text-lg">
            Start with the two free diagnostics. See where your organization stands across the five elements, then look at your own contribution. Then read the book.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button asChild>
              <a href={LINKS.diagnostic} target="_blank" rel="noreferrer">
                Courage Economy Diagnostic
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={LINKS.inventory} target="_blank" rel="noreferrer">
                Lie Economy Inventory
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={LINKS.amazon} target="_blank" rel="noreferrer">
                Read the book
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
          </div>
          <p className="mt-5 text-sm text-paper-dim">
            Two public tools. Then the book. Then the work.
          </p>
          <HeroProof />
          <p className="mt-8 text-sm tracking-wide text-muted">{SITE.sequence}</p>
        </div>
        <BookObject />
      </div>
      <dl className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-4">
        {[
          ["25+", "years in the work"],
          ["Nuclear", "safety rooms"],
          ["C-suite", "and the floor"],
          ["INPO 15-005", "team competencies author"],
        ].map(([k, v]) => (
          <div key={k} className="bg-navy px-4 py-5 sm:px-6">
            <dt className="font-display text-2xl text-paper sm:text-3xl">{k}</dt>
            <dd className="mt-1 text-xs tracking-wide text-muted uppercase">{v}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
