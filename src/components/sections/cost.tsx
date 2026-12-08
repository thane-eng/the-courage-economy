import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { LINKS, SYMPTOMS } from "@/lib/site";

export function Cost() {
  return (
    <section id="cost" className="bg-paper px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-2xl">
          <p className="eyebrow">The cost</p>
          <h2 className="font-display mt-4 text-section tracking-display text-balance text-ink">
            Silence doesn’t show up on the P&amp;L. Its effects do.
          </h2>
          <div className="rule-gold my-8" />
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2">
          {SYMPTOMS.map((s, i) => (
            <Reveal key={s.title} delay={i * 60}>
              <article className="h-full border border-rule p-7 sm:p-8">
                <h3 className="font-display text-xl text-ink sm:text-2xl">{s.title}</h3>
                <p className="mt-3 text-body leading-relaxed text-ink-soft">{s.body}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-12 flex flex-col gap-5 border-t border-rule pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display max-w-2xl text-xl leading-snug text-ink sm:text-2xl">
            The free diagnostic puts a dollar figure on what this is costing your
            organization each year.
          </p>
          <Button asChild className="self-start sm:self-auto">
            <a href={LINKS.diagnostic} target="_blank" rel="noreferrer">
              See your number
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
