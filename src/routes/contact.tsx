import { createFileRoute } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { PageHero, PageShell } from "@/components/page-shell";
import { Button } from "@/components/ui/button";
import { LINKS } from "@/lib/site";
import { pageHead } from "@/lib/seo";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () =>
    pageHead({
      title: "Contact Thane Bellomo",
      description:
        "Start a conversation with Thane Bellomo about executive coaching and building a Courage Economy.",
      path: "/contact",
    }),
});

function ContactPage() {
  return (
    <PageShell>
      <PageHero
        eyebrow="Contact"
        title="If the diagnostic named something you cannot unsee, this is the next conversation."
      >
        <p>
          Executive coaching and organizational work for leaders who are done buying harmony with comfortable lies.
        </p>
      </PageHero>

      <section className="bg-paper px-5 py-20 sm:px-8">
        <div className="mx-auto max-w-3xl space-y-8 text-body leading-relaxed text-ink-soft">
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <a href={LINKS.calendly} target="_blank" rel="noreferrer">
                Book a call
                <ArrowUpRight className="size-4" />
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="/work">How the work happens</a>
            </Button>
          </div>

          <p>
            Prefer to write first? Send a message on{" "}
            <a
              href={LINKS.linkedin}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-gold"
            >
              LinkedIn
            </a>
            .
          </p>

          <p>
            Haven&apos;t taken it yet?{" "}
            <a
              href={LINKS.diagnostic}
              target="_blank"
              rel="noreferrer"
              className="underline decoration-gold"
            >
              Start with the free Courage Economy Diagnostic
            </a>
            .
          </p>
        </div>
      </section>
    </PageShell>
  );
}
