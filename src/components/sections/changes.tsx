import { Reveal } from "@/components/reveal";
import { CHANGES } from "@/lib/site";

export function Changes() {
  return (
    <section id="changes" className="bg-navy px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">What changes</p>
          <h2 className="font-display mt-4 text-section tracking-display text-balance text-paper">
            What you should see, and how you’ll know.
          </h2>
          <div className="rule-gold my-8" />
        </Reveal>

        <div className="grid gap-x-12 gap-y-10 sm:grid-cols-2">
          {CHANGES.map((c, i) => (
            <Reveal key={c.title} delay={i * 60}>
              <h3 className="font-display text-xl text-paper sm:text-2xl">{c.title}</h3>
              <p className="mt-2 text-body leading-relaxed text-paper-dim">{c.body}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-14 max-w-3xl border-l-2 border-gold pl-5">
          <p className="text-body leading-relaxed text-pretty text-paper-dim">
            <strong className="text-paper">How it’s measured.</strong> Your team takes
            the diagnostic at the start and again at the end. You see the change in each
            of the five elements, and in the estimated cost, side by side. No engagement
            scores, no culture statements: observable shifts in what gets said, rewarded
            and measured.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
