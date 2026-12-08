import { Reveal } from "@/components/reveal";
import { ELEMENTS } from "@/lib/site";

export function Cause() {
  return (
    <section id="idea" className="bg-navy px-5 py-24 sm:px-8 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">Why it happens</p>
          <h2 className="font-display mt-4 text-section tracking-display text-balance text-paper">
            It isn’t a courage problem. It’s a design problem.
          </h2>
          <div className="rule-gold my-8" />
          <div className="space-y-6 text-body leading-relaxed text-pretty text-paper-dim">
            <p>
              Every organization teaches people which news is safe to send up. When a
              green scorecard earns more credit than a true one, and the person who
              raises a concern pays for it, silence becomes the rational choice. That’s
              a{" "}
              <a href="/lie-economy" className="underline decoration-gold">
                Lie Economy
              </a>
              .
            </p>
            <p>
              You can’t fix it by asking people to be braver. You fix it by changing
              what the organization rewards, so that telling the truth is cheaper than
              hiding it. Five elements make that happen.
            </p>
          </div>
        </Reveal>

        <ol className="mt-14 grid gap-px overflow-hidden rounded-sm border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-5">
          {ELEMENTS.map((el) => (
            <li key={el.num} className="bg-navy p-6">
              <p className="font-display text-gold">{el.num}</p>
              <h3 className="font-display mt-2 text-xl text-paper">{el.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-paper-dim">{el.line}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-sm text-paper-dim">
          <a href="/elements" className="underline decoration-gold">
            See the five elements in full
          </a>
        </p>
      </div>
    </section>
  );
}
