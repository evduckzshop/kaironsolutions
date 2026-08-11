import type { Metadata } from "next";
import Image from "next/image";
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
    title: "Your problem first, not our product",
    detail:
      "We don't arrive with something to sell. We look at how your business actually runs and build for that — and if a spreadsheet formula solves it, we'll tell you that instead.",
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

// Deliberately no per-person bios: Matthew and Justin do the same work and
// share credit for all of it. The shared statement below does the describing.
const founders = [
  { name: "Matthew Tran", role: "Co-founder", photo: "/team/matt.jpg" },
  { name: "Justin Nguyen", role: "Co-founder", photo: "/team/justin.png" },
];

export default function AboutPage() {
  return (
    <>
      <Section className="pt-20">
        <div className="max-w-3xl">
          <p className="eyebrow mb-5">About</p>
          <h1 className="display text-4xl leading-tight text-balance text-ink sm:text-5xl">
            Why Kairon
          </h1>
          {/* TODO(client): confirm/refine name story (CONTENT-TODO.md #2) */}
          <div className="mt-6 space-y-4 text-xl leading-relaxed text-muted">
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

      <Section tone="surface">
        <SectionHeading
          eyebrow="Who we are"
          title="The founders"
          lede="Kairon is the two of us, and we both do all of it."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {founders.map((f) => (
            <div
              key={f.name}
              className="flex items-center gap-5 rounded-2xl bg-canvas p-8"
            >
              {/* Object position biased upward — both photos are full-body
                  shots, so a centred square crop would cut the face. */}
              <Image
                src={f.photo}
                alt={f.name}
                width={224}
                height={224}
                className="h-24 w-24 shrink-0 rounded-full border border-hairline object-cover object-[50%_28%]"
              />
              <div>
                <h3 className="display text-2xl text-ink">{f.name}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.16em] text-dim">
                  {f.role}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 max-w-3xl text-lg leading-relaxed text-muted">
          <p>
            There is no split between us. We both talk to clients, design the
            automation, write the code, and test it before it ships — every
            project, start to finish. Whichever of us you speak to is one of the
            two people who built it.
          </p>
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="How we work" title="What we hold to" />
        <div className="grid gap-5 sm:grid-cols-3">
          {values.map((v) => (
            <div key={v.title} className="rounded-2xl bg-surface p-7">
              <h3 className="display text-xl text-ink">
                {v.title}
              </h3>
              <p className="mt-2 leading-relaxed text-muted">{v.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaSection
        title="Talk to the founders"
        lede={`Book a free discovery call with ${site.founders[0]} and ${site.founders[1]}. Thirty minutes, plain English, zero pressure.`}
      />
    </>
  );
}
