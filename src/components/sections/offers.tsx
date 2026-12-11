import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { OFFERS } from "@/lib/site";

export function Offers() {
  return (
    <section id="work" className="bg-paper px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">How we work</p>
          <h2 className="font-display mt-4 text-section tracking-display text-balance text-ink">
            Five steps. Start where you are.
          </h2>
          <div className="rule-gold my-8" />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {OFFERS.map((o, i) => (
            <Reveal key={o.name} delay={i * 60}>
              <article className="flex h-full flex-col border border-rule p-7">
                <p className="font-display text-gold">{o.step}</p>
                <h3 className="font-display mt-2 text-xl text-ink sm:text-2xl">{o.name}</h3>
                <p className="font-display mt-4 text-2xl text-ink">{o.price}</p>
                <p className="mt-1 text-xs tracking-wide text-ink-soft uppercase">{o.time}</p>
                <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-soft">{o.body}</p>
                <Button asChild className="mt-7 self-start" size="sm">
                  <a href={o.href} target="_blank" rel="noreferrer">
                    {o.cta}
                    <ArrowUpRight className="size-4" />
                  </a>
                </Button>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-8 max-w-3xl text-body leading-relaxed text-ink-soft">
          <p>
            Most clients start with the Readout. It stands on its own, and the main time
            commitment for your leadership team is one half-day session. The Readout fee
            is credited toward the Intervention if you start within 60 days. If you want
            to start smaller, the Bad News Path Review looks at one area in three weeks,
            and its fee is credited toward the Readout if you start within 60 days.
          </p>
        </Reveal>

        <Reveal className="mt-16 grid gap-8 rounded-sm bg-ink px-7 py-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <p className="text-xs tracking-eyebrow text-gold uppercase">Separate offer</p>
            <h3 className="font-display mt-3 text-2xl text-[#faf7f0] sm:text-3xl">
              Scorecard Stress Test: test your incentives before you change them.
            </h3>
            <p className="mt-4 max-w-2xl text-body leading-relaxed text-[#d9d4c9]">
              We build a simulation of your organization from your real reporting chain,
              scorecard and the unwritten rules your people describe. Then we change the
              incentives and watch how behavior shifts: where bad news softens or stops
              on its way up, and which redesign fixes it.
            </p>
            <p className="mt-4 text-sm text-[#d9d4c9]">
              Pilot $25,000–$30,000 · Standard $50,000–$60,000 · 8 weeks
            </p>
          </div>
          <Button asChild className="self-start lg:self-auto">
            <a href="/stress-test">
              See how it works
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
