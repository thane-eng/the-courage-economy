import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { LINKS, SITE } from "@/lib/site";

export function Work() {
  return (
    <section id="about" className="bg-navy px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[0.42fr_1fr] lg:gap-16">
          <Reveal>
            <img
              src="/brand/thane-headshot.jpg"
              alt="Thane Bellomo"
              width={480}
              height={480}
              className="mx-auto aspect-square w-full max-w-sm rounded-sm border border-hairline object-cover"
            />
          </Reveal>
          <Reveal delay={80}>
            <p className="eyebrow">Who you’ll work with</p>
            <h2 className="font-display mt-4 text-section tracking-display text-paper">
              Thane Bellomo
            </h2>
            <div className="rule-gold my-6" />
            <div className="space-y-5 text-body leading-relaxed text-pretty text-paper-dim">
              <p>
                More than 25 years in rooms where the cost of silence is not
                metaphorical: nuclear safety, healthcare, manufacturing and the
                C-suite.
              </p>
              <p>
                Fifteen years leading organizational development in the U.S. nuclear
                industry. Author of the INPO 15-005 team effectiveness competencies,
                still in use, and of <em>{SITE.fullTitle}</em>.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-4 text-sm">
              <a href="/about" className="underline decoration-gold">
                More about Thane
              </a>
              <a href="/book" className="underline decoration-gold">
                About the book
              </a>
            </div>
          </Reveal>
        </div>

        <Reveal className="mt-24 border-t border-hairline pt-16 text-center">
          <h2 className="font-display mx-auto max-w-3xl text-section tracking-display text-balance text-paper">
            Find out what silence is costing you.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-body leading-relaxed text-paper-dim">
            Twenty minutes. Free. You’ll see where your organization stands across the
            five elements and what the gaps are likely costing each year.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button asChild>
              <a href={LINKS.diagnostic} target="_blank" rel="noreferrer">
                Take the free diagnostic
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href={LINKS.calendly} target="_blank" rel="noreferrer">
                Or book a 20-minute call
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
