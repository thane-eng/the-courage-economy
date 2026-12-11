export const SITE = {
  name: "The Courage Economy",
  url: "https://www.thecourageeconomy.net",
  tagline: "A field guide for leaders building organizations where truth is the default",
  title: "The Courage Economy",
  subtitle: "Why Companies Lie and How to Change Yours",
  fullTitle: "The Courage Economy: Why Companies Lie and How to Change Yours",
  sequence: "Two public tools. Then the book. Then the work.",
  author: "Thane Bellomo",
  org: "Bellomo Leadership LLC",
  releaseDate: "October 15, 2026",
  releaseIso: "2026-10-15",
  description:
    "The Courage Economy by Thane Bellomo is a field guide for leaders building organizations where truth is the default. Take the free diagnostic, read the book (available now on Amazon), or start the work.",
};

export const LINKS = {
  diagnostic: "https://diagnostic.thecourageeconomy.net",
  inventory: "https://diagnostic.thecourageeconomy.net/inventory.html",
  substack: "https://thane.substack.com",
  youtube: "https://www.youtube.com/@thanebellomo",
  linkedin: "https://www.linkedin.com/in/thanebellomo/",
  amazon: "https://www.amazon.com/dp/B0H9Y56TPG",
  contact: "/contact",
  calendly: "https://calendly.com/thanebellomo",
  nameSite: "https://thanebellomo.com",
  turnaroundCase: "/downloads/Site_Turnaround_Case_Study.pdf",
} as const;

export const SYMPTOMS = [
  {
    title: "Distrust",
    body: "People hear one thing in the all-hands and another in the hallway. They stop believing leadership, and leadership stops hearing the truth.",
  },
  {
    title: "Slow innovation",
    body: "Ideas die in the meeting before the meeting. Nobody challenges the plan, so the plan never gets better.",
  },
  {
    title: "Teams that agree and don’t deliver",
    body: "Everyone nods, nobody commits, and the same decision comes back three months later.",
  },
  {
    title: "Turnover of the people you can least afford to lose",
    body: "Your best people speak up first. When it costs them, they leave first.",
  },
] as const;

export const CHANGES = [
  {
    title: "Bad news arrives earlier",
    body: "Problems reach the people who can act while there is still time to act.",
  },
  {
    title: "Decisions stick",
    body: "Disagreement happens in the room, so it doesn’t come back later.",
  },
  {
    title: "Ideas get tested, not buried",
    body: "Challenge is expected, so plans improve before they launch.",
  },
  {
    title: "Your best people stay",
    body: "Speaking up stops being a career risk.",
  },
] as const;

export const OFFERS = [
  {
    step: "01",
    name: "Courage Economy Diagnostic",
    time: "20 minutes",
    price: "Free",
    body: "35 questions across the five elements, with an estimate of what silence is costing your organization each year.",
    cta: "Take the diagnostic",
    href: LINKS.diagnostic,
    external: true,
  },
  {
    step: "02",
    name: "Bad News Path Review",
    time: "3 weeks · one area · up to 8 leaders",
    price: "$7,500",
    body: "A smaller first step. The diagnostic for up to 8 leaders, 3 confidential interviews, a trace of one recent problem that reached you late, a review of the escalation rules that slowed it, a short written readout, and a 2-hour session with you and your direct reports to agree the first change.",
    cta: "Book a call",
    href: LINKS.calendly,
    external: true,
  },
  {
    step: "03",
    name: "Courage Economy Readout",
    time: "3–4 weeks · about 15 leaders",
    price: "$12,500–$15,000",
    body: "The diagnostic and Lie Economy Inventory for your leadership team, 5–6 confidential interviews, a review of your real scorecard and escalation rules, a written readout of the official versus the lived scorecard, and a half-day redesign session.",
    cta: "Book a call",
    href: LINKS.calendly,
    external: true,
  },
  {
    step: "04",
    name: "Courage Economy Intervention",
    time: "6 months",
    price: "$45,000",
    body: "The four stages: diagnosis, incentives assessment, designing productive struggle, and monitoring progress. Re-measured at the end so you see what changed.",
    cta: "Book a call",
    href: LINKS.calendly,
    external: true,
  },
  {
    step: "05",
    name: "Courage Leadership Coaching",
    time: "Ongoing",
    price: "$7,500 / month",
    body: "Bi-weekly coaching sessions with your senior team to keep the changes in place, with periodic re-measurement.",
    cta: "Book a call",
    href: LINKS.calendly,
    external: true,
  },
] as const;

export const NAV = [
  { href: "/#work", label: "How we work" },
  { href: "/#proof", label: "Results" },
  { href: "/nuclear", label: "Nuclear" },
  { href: "/stress-test", label: "Stress Test" },
  { href: "/book", label: "The Book" },
  { href: "/downloads", label: "Downloads" },
  { href: "/ask", label: "Ask" },
  { href: "/about", label: "About" },
] as const;

export const ELEMENTS = [
  {
    num: "01",
    slug: "important-work",
    name: "Important Work",
    role: "The Foundation",
    line: "When the work truly matters, lies become intolerable.",
    missing:
      "People smile, nod, and protect themselves. Fake work multiplies because the cost of calling it fake is higher than the cost of performing it.",
    monday:
      "Kill one project everyone knows does not matter. Say why out loud. Watch what happens to the room.",
    angle: -90,
  },
  {
    num: "02",
    slug: "curiosity",
    name: "Curiosity",
    role: "The Lubricant",
    line: "Real questions. Not theater. Tell me more.",
    missing:
      "Questions become performances. Leaders ask to look open, then punish the answer. People learn to bring theater instead of information.",
    monday:
      "In the next meeting, ask one question you do not already know the answer to. Then stay quiet long enough for the real answer.",
    angle: -18,
  },
  {
    num: "03",
    slug: "challenge",
    name: "Challenge",
    role: "The Crucible",
    line: "Protected, expected dissent — especially on what counts.",
    missing:
      "Dissent is treated as disloyalty. The smartest people in the room spend their energy calculating whether it is safe to speak.",
    monday:
      "Ask: \"Tell me why this is a dumb idea.\" If nobody answers, you do not have a challenge problem. You have a fear problem.",
    angle: 54,
  },
  {
    num: "04",
    slug: "trust",
    name: "Trust",
    role: "The Revelation",
    line: "Revealed under pressure. Not declared on the wall.",
    missing:
      "Trust is a poster. It holds in routine and collapses the first time honesty costs a leader something.",
    monday:
      "Name one time you protected comfort over truth. Do it in front of the people who already know.",
    angle: 126,
  },
  {
    num: "05",
    slug: "community",
    name: "Community",
    role: "The Bond",
    line: "Forged in shared struggle. Not in off-sites.",
    missing:
      "Community is scheduled. Off-sites, values days, and language about \"family\" try to buy what only shared hard work creates.",
    monday:
      "Put two teams on one problem that actually matters and keep them together until it is solved. Community follows the work.",
    angle: 198,
  },
] as const;

export const TOOLS = [
  {
    kicker: "Your organization",
    name: "Courage Economy Diagnostic",
    body: "35 questions. 15–20 minutes. Where this organization actually stands across the five elements — and what the gaps are costing.",
    href: LINKS.diagnostic,
    cta: "Start the diagnostic",
    stats: [
      { value: "35", label: "questions" },
      { value: "15–20", label: "minutes" },
      { value: "5", label: "elements" },
    ],
  },
  {
    kicker: "Yourself",
    name: "Lie Economy Inventory",
    body: "37 statements. Answer how it actually is, not how you have described it. Then give it to your people and compare.",
    href: LINKS.inventory,
    cta: "Take the inventory",
    stats: [
      { value: "37", label: "statements" },
      { value: "You", label: "first" },
      { value: "Then", label: "your people" },
    ],
  },
] as const;
