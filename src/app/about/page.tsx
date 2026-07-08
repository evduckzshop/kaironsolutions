import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaSection } from "@/components/CtaSection";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Kairon Solutions — founded by Matthew Tran and Justin Nguyen to give small businesses their moments back by removing repetitive work.",
};

const values = [
  {
    title: "Practical over hype",
    detail:
      "We don't sell 'AI transformation.' We fix the task that ate your Tuesday. If a spreadsheet formula solves it, we'll tell you that instead.",
  },
  {
    title: "Small-business first",
    detail:
      "Everything we build is priced, sized, and explained for real small businesses — not enterprise budgets and IT departments.",
  },
  {
    title: "Plain-English communication",
    detail:
      "If we can't explain what we built in one sentence you'd say to a friend, we haven't finished building it.",
  },
];

// TODO(client): bios + headshots pending (CONTENT-TODO.md #7)
const founders = [
  {
    name: "Matthew Tran",
    role: "Co-founder",
    bio: "[PLACEHOLDER] Bio coming soon — Matthew leads product and engineering, turning messy manual workflows into tools that run themselves.",
    initials: "MT",
  },
  {
    name: "Justin Nguyen",
    role: "Co-founder",
    bio: "[PLACEHOLDER] Bio coming soon — Justin leads client strategy, finding the hours hiding in a business's week and mapping the way back to them.",
    initials: "JN",
  },
];

export default function AboutPage() {
  return (
    <>
      <Section className="pt-20">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-sage-600">
            About us
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-balance text-ink sm:text-5xl">
            Named for the moment things click.
          </h1>
          {/* TODO(client): confirm/refine name story (CONTENT-TODO.md #2) */}
          <div className="mt-6 space-y-4 text-xl leading-relaxed text-sage-700">
            <p>
              The ancient Greeks had two words for time.{" "}
              <em>Chronos</em> is clock time — the kind that gets eaten by
              data entry and follow-up emails. <em>Kairos</em> is the opportune
              moment — the right time, when things come together.
            </p>
            <p>
              Small business owners are rich in chronos spent and poor in
              kairos found. Kairon exists to flip that: we remove the
              repetitive work so you get your moments back — for customers,
              for family, for the ideas you never have time to try.
            </p>
          </div>
        </div>
      </Section>

      <Section tone="cream">
        <SectionHeading eyebrow="Who we are" title="The founders" />
        <div className="grid gap-5 sm:grid-cols-2">
          {founders.map((f) => (
            <div key={f.name} className="rounded-2xl bg-canvas p-8">
              {/* [PLACEHOLDER] Headshot pending — initials avatar until supplied */}
              <div className="flex h-20 w-20 items-center justify-center rounded-full bg-brand font-display text-2xl font-semibold text-cream">
                {f.initials}
              </div>
              <h3 className="mt-5 font-display text-2xl font-semibold text-ink">
                {f.name}
              </h3>
              <p className="text-sm font-semibold uppercase tracking-wider text-sage-600">
                {f.role}
              </p>
              <p className="mt-3 leading-relaxed text-sage-700">{f.bio}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="Three things we won't compromise on" />
        <div className="grid gap-5 sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-cream p-7">
              <h3 className="font-display text-xl font-semibold text-ink">
                {v.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sage-700">{v.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaSection
        title="Let's find your kairos moment"
        lede={`Book a free discovery call with ${site.founders[0]} and ${site.founders[1]}. Thirty minutes, plain English, zero pressure.`}
      />
    </>
  );
}
