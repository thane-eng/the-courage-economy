import { Download } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/site";

const FIGURES = [
  ["50%+", "fewer safety incidents and near misses"],
  ["18 months", "from least safe to safest in the industry"],
  ["Worst → best", "every major operational metric improved"],
] as const;

const HOW = [
  ["Important Work", "A public goal: become the safest site in the industry within 18 months."],
  ["Challenge", "The leadership team was given that work together and held to it. If you want teamwork, give the team work."],
  ["Curiosity", "Questions were rewarded, not discouraged, regardless of rank. The practice continues today."],
  ["Community", "Pride and standards that kept reinforcing themselves after the goal was hit."],
] as const;

export function Proof() {
  return (
    <section id="proof" className="bg-paper px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Framework in action · Nuclear energy</p>
          <h2 className="font-display mt-4 text-section tracking-display text-balance text-ink">
            From least safe to safest in the industry in 18 months.
          </h2>
          <div className="rule-gold my-8" />
        </Reveal>

        <dl className="grid gap-px overflow-hidden rounded-sm border border-rule bg-rule sm:grid-cols-3">
          {FIGURES.map(([k, v]) => (
            <div key={k} className="bg-paper px-6 py-7">
              <dt className="font-display text-3xl text-ink sm:text-4xl">{k}</dt>
              <dd className="mt-2 text-xs tracking-wide text-ink-soft uppercase">{v}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <div className="space-y-6 text-body leading-relaxed text-pretty text-ink-soft">
              <p>
                In 2013 a U.S. nuclear site was the least safe in the country. Work was
                constant, but nobody was aligned around an outcome. The leadership team
                managed their own metrics and little else.
              </p>
              <p>
                As OD consultant to the site’s leadership, Thane advised on the cultural
                and team approach behind the turnaround.
              </p>
            </div>
            <Button asChild variant="outlineInk" className="mt-8">
              <a href={LINKS.turnaroundCase} target="_blank" rel="noreferrer">
                <Download className="size-4" />
                Read the full case study
              </a>
            </Button>
          </Reveal>
          <Reveal delay={80}>
            <ul className="space-y-5">
              {HOW.map(([name, body]) => (
                <li key={name} className="border-l-2 border-gold pl-4">
                  <p className="font-display text-lg text-ink">{name}</p>
                  <p className="mt-1 text-body leading-relaxed text-ink-soft">{body}</p>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
