import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight, Download } from "lucide-react";
import { PageHero, PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/nuclear")({
  component: NuclearPage,
  head: () =>
    pageHead({
      title: "Nuclear & Energy Operations",
      description:
        "Test your scorecard before an event does. Bad News Path Review, Incentive & Escalation Readout and Scorecard Stress Test for U.S. nuclear sites, built around the NRC traits of a positive safety culture.",
      path: "/nuclear",
    }),
});

const OFFER_SHEET = "/downloads/Bellomo_Leadership_Nuclear_Offer_Sheet.pdf";

const TRAITS = [
  "Environment for Raising Concerns",
  "Questioning Attitude",
  "Problem Identification and Resolution",
] as const;

const PATH_REVIEW = [
  "Courage Economy Diagnostic for up to 8 leaders",
  "3 confidential interviews",
  "A trace of one recent problem that reached you late",
  "A review of the escalation rules that slowed it",
  "A short written readout",
  "A 2-hour session with you and your direct reports to agree the first change",
] as const;

const READOUT = [
  "Courage Economy Diagnostic (35 questions) and Lie Economy Inventory (37 statements) for the leadership team",
  "5–6 confidential interviews",
  "Review of the real scorecard, recognition rules, and escalation and corrective-action (CAP) rules",
  "A written official-versus-lived scorecard readout",
  "A half-day redesign session with the leadership team",
] as const;

const PHASES = [
  ["Weeks 1–2", "Kickoff and documents"],
  ["Weeks 2–4", "Anonymous survey (12–15 minutes for most people)"],
  ["Weeks 4–6", "Build and validate against one past event"],
  ["Weeks 6–7", "Stress-test the current scorecard and 1–2 redesigns"],
  ["Week 8", "Sponsor preview and half-day redesign session"],
] as const;

function NuclearPage() {
  return (
    <PageShell>
      <PageHero eyebrow="Nuclear & energy operations" title="Test your scorecard before an event does.">
        <p>
          After an event, the question is rarely “did anyone know?” It is “why didn’t it
          reach the people who could act, in time?”
        </p>
        <p>
          Scorecards, recognition, and reporting rules quietly teach people which news
          is safe to send up. When a green board earns more credit than a true one, good
          people learn to manage the board. That is a design problem, and design
          problems can be tested before they cause an event.
        </p>
        <div className="flex flex-wrap gap-3 pt-3">
          <Button asChild>
            <a href={LINKS.calendly} target="_blank" rel="noreferrer">
              Book a 20-minute conversation
              <ArrowUpRight className="size-4" />
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={OFFER_SHEET} target="_blank" rel="noreferrer">
              <Download className="size-4" />
              Offer sheet (PDF)
            </a>
          </Button>
        </div>
      </PageHero>

      <section className="bg-paper px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <div className="max-w-3xl space-y-5 text-body leading-relaxed text-ink-soft">
            <p>
              This work is for U.S. nuclear sites under organizational strain: restart
              and new-start organizations, operating plants, and supplier or quality
              assurance functions. It is built around three NRC traits of a positive
              safety culture. Those traits matter most when safety goals compete with
              production, schedule, or cost.
            </p>
          </div>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {TRAITS.map((t) => (
              <li key={t} className="border-l-2 border-gold bg-stone-100 px-5 py-4 font-display text-lg text-ink">
                {t}
              </li>
            ))}
          </ul>

          <div className="mt-16 grid gap-6 lg:grid-cols-3">
            <article className="flex flex-col rounded-2xl border border-rule/60 bg-stone-100 p-8">
              <p className="text-sm tracking-wide text-gold uppercase">Start here</p>
              <h2 className="font-display mt-2 text-2xl tracking-display text-ink">
                Bad News Path Review
              </h2>
              <p className="font-display mt-4 text-3xl text-ink">$7,500</p>
              <p className="mt-1 text-sm text-ink-soft">
                3 weeks · one area · up to 8 leaders
              </p>
              <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-body leading-relaxed text-ink-soft">
                {PATH_REVIEW.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p className="mt-6 border-t border-rule pt-4 text-sm text-ink-soft">
                A smaller first step. The fee is credited toward the Tier 1 Readout if you
                start within 60 days.
              </p>
            </article>

            <article className="flex flex-col rounded-2xl border border-rule/60 bg-stone-100 p-8">
              <p className="text-sm tracking-wide text-gold uppercase">Tier 1</p>
              <h2 className="font-display mt-2 text-2xl tracking-display text-ink">
                Incentive &amp; Escalation Readout
              </h2>
              <p className="font-display mt-4 text-3xl text-ink">$12,500–$15,000</p>
              <p className="mt-1 text-sm text-ink-soft">
                3–4 weeks · one site or function · about 15 leaders · a fixed package, no
                simulation and no AI
              </p>
              <ul className="mt-6 flex-1 list-disc space-y-2 pl-5 text-body leading-relaxed text-ink-soft">
                {READOUT.map((r) => (
                  <li key={r}>{r}</li>
                ))}
              </ul>
              <p className="mt-6 border-t border-rule pt-4 text-sm text-ink-soft">
                The main time commitment for the leadership team is the half-day session.
                This readout can stand alone.
              </p>
            </article>

            <article className="flex flex-col rounded-2xl border border-gold/60 bg-slate-100 p-8">
              <p className="text-sm tracking-wide text-gold uppercase">Tier 2 · Upgrade</p>
              <h2 className="font-display mt-2 text-2xl tracking-display text-ink">
                Scorecard Stress Test
              </h2>
              <p className="font-display mt-4 text-3xl text-ink">Pilot $25,000–$30,000</p>
              <p className="mt-1 text-sm text-ink-soft">
                Standard $50,000–$60,000 · eight weeks, five phases
              </p>
              <p className="mt-6 text-body leading-relaxed text-ink-soft">
                We rebuild your site as a simulation from your real reporting chain,
                scorecard, and the unwritten rules your people describe, then run a
                slow-developing problem through it to show where bad news softens or
                stops on its way up, and why.
              </p>
              <ol className="mt-5 space-y-2 text-sm text-ink-soft">
                {PHASES.map(([when, what], i) => (
                  <li key={when} className="flex gap-3">
                    <span className="font-display text-gold">{i + 1}</span>
                    <span>
                      <strong className="text-ink">{when}:</strong> {what}
                    </span>
                  </li>
                ))}
              </ol>
              <p className="mt-6 border-t border-rule pt-4 text-sm text-ink-soft">
                100% of the Tier 1 fee is credited if you upgrade within 60 days. Two or
                three pilot sites are being accepted at the reduced fee, with one extra
                follow-up run of the redesign you choose. In return: one past event to
                validate against, candid feedback, and a de-identified case study only
                with your approval before anything is published.
              </p>
              <a href="/stress-test" className="mt-4 text-sm text-ink underline decoration-gold">
                How the Stress Test works
              </a>
            </article>
          </div>

          <div className="mt-16 grid gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">What a site provides</p>
              <ul className="mt-4 list-disc space-y-2 pl-5 text-body leading-relaxed text-ink-soft">
                <li>An executive sponsor</li>
                <li>
                  Access to the people in scope and to the scorecard, recognition, and
                  escalation/CAP rules
                </li>
                <li>For a pilot: one past event to validate against</li>
              </ul>
            </div>
            <div>
              <p className="eyebrow">How information is handled</p>
              <p className="mt-4 text-body leading-relaxed text-ink-soft">
                This is not a compliance assessment, not an NRC independent safety-culture
                assessment, and not a prediction of how any specific person will behave.
                No names, personnel files, or personality assessments are used; roles are
                positions, not people. Survey groups smaller than five are not reported
                separately. Your documents stay yours, used only for this engagement under
                a mutual NDA, and are returned or destroyed on request. Tier 1 uses no AI.
                If AI is used in a Scorecard Stress Test pilot, only de-identified
                site-model and survey themes reach the model, never raw responses or
                personal data.
              </p>
            </div>
          </div>

          <div className="mt-16 max-w-3xl space-y-5 border-t border-rule pt-10 text-body leading-relaxed text-ink-soft">
            <p className="eyebrow">About this work</p>
            <p>
              Thane Bellomo spent 15 years leading organizational development in the U.S.
              nuclear industry, including work on INPO 15-005 team competencies, and more
              than 25 years in the work. As OD consultant to a site that went from least
              safe in the industry to safest in 18 months, he advised on the cultural and
              team approach behind the turnaround.{" "}
              <a href={LINKS.turnaroundCase} target="_blank" rel="noreferrer" className="underline decoration-gold">
                Read the case study
              </a>
              .
            </p>
            <p>
              A simulated plant of 20 AI agents was run 20 times through the same slow
              equipment failure, changing only the scorecard. In that illustration, a
              scorecard that rewarded a clean board more than doubled time to act (week
              2.8 versus week 1.2). That was a small sample on a fictional plant, not a
              prediction of how any specific person or site will behave. Running the test
              on your own system, against a past event you already understand, is what
              moves it from illustration toward evidence.
            </p>
            <div className="flex flex-wrap gap-3 pt-3">
              <Button asChild>
                <a href={LINKS.calendly} target="_blank" rel="noreferrer">
                  Book a 20-minute conversation
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
              <Button asChild variant="outlineInk">
                <a href="/contact">Contact</a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </PageShell>
  );
}
