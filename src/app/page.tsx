import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaSection } from "@/components/CtaSection";
import { Reveal } from "@/components/motion/Reveal";
import { TiltCard } from "@/components/motion/TiltCard";
import { services } from "@/lib/services";
import { getProjects } from "@/lib/portfolio";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — ${site.tagline}`,
  description:
    "Whatever is slowing your business down, Kairon builds the fix. Custom automation for small businesses — workflow automation, chatbots, and bespoke tools.",
};

const pains = [
  {
    title: "Inventory entry",
    detail: "Typing the same item details into three different systems.",
  },
  {
    title: "Email follow-ups",
    detail: "Meaning to follow up with customers — and forgetting half of them.",
  },
  {
    title: "Scheduling ping-pong",
    detail: "Six messages back and forth just to lock in one appointment.",
  },
  {
    title: "Copy-paste data entry",
    detail: "Moving numbers from emails to spreadsheets, again and again.",
  },
];

// Hero panel: real projects, chosen to show range rather than a single flow.
// Three businesses with nothing in common is the argument the page is making.
const range = [
  { from: "Vintage clothing", to: "Voice-to-inventory tool" },
  { from: "Trading cards", to: "Full operations platform" },
  { from: "Creative agency", to: "Automated newsletters" },
];

const steps = [
  {
    n: "1",
    title: "Discovery call",
    detail:
      "A free 30-minute chat about where your hours actually go. Plain English, no sales pressure.",
  },
  {
    n: "2",
    title: "We build it",
    detail:
      "We design and build the automation, test it with your real work, and adjust until it fits.",
  },
  {
    n: "3",
    title: "You get your time back",
    detail:
      "The busywork runs itself. You focus on customers, product, and growth — the work that matters.",
  },
];

export default async function HomePage() {
  // Real work, in place of the invented testimonials that used to sit here.
  // Add a testimonials section back once real client quotes exist.
  const projects = (await getProjects()).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <Section grid className="pt-20 sm:pt-28">
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="max-w-2xl">
            <Reveal as="p" className="eyebrow mb-5">
              Custom automation for small businesses
            </Reveal>
            <Reveal delay={80}>
              <h1 className="display text-4xl leading-[1.08] text-balance text-ink sm:text-6xl">
                Whatever&apos;s slowing you down, we build the fix.
              </h1>
            </Reveal>
            <Reveal as="p" delay={160} className="mt-6 max-w-xl text-xl leading-relaxed text-muted">
              No packages, no template. We start with the work that&apos;s
              actually costing you time, then build the tool that removes it —
              whatever that turns out to be.
            </Reveal>
            <Reveal delay={240} className="mt-9 flex flex-wrap gap-4">
              <Button href="/contact" size="lg">
                Book a free call
              </Button>
              <Button href="/portfolio" size="lg" variant="secondary">
                See our work
              </Button>
            </Reveal>
          </div>

          {/* Range panel — three real builds, deliberately unalike */}
          <Reveal delay={320} className="relative hidden lg:block">
            <div className="float-slow panel rounded-3xl p-7 [transform:perspective(1200px)_rotateY(-7deg)_rotateX(3deg)]">
              <p className="eyebrow mb-5">What we have been asked for</p>
              <ul className="space-y-3">
                {range.map((r, i) => (
                  <li
                    key={r.from}
                    className="relative rounded-xl border border-hairline bg-void/60 px-4 py-3"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs text-dim">{r.from}</span>
                      <span
                        aria-hidden="true"
                        className="ml-auto h-1.5 w-1.5 rounded-full bg-accent"
                        style={{
                          animation: `pulse-line 2.4s ease-in-out ${i * 0.3}s infinite`,
                        }}
                      />
                    </div>
                    <p className="mt-1 text-sm text-ink">{r.to}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-5 flex items-center justify-between rounded-xl border border-accent/25 bg-accent/8 px-4 py-3">
                <span className="font-mono text-xs text-accent-bright">
                  in_common
                </span>
                <span className="display text-lg text-accent-bright">Nothing</span>
              </div>
            </div>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-8 -z-10 [background:radial-gradient(24rem_18rem_at_60%_50%,rgba(59,130,246,0.18),transparent_70%)]"
            />
          </Reveal>
        </div>
      </Section>

      {/* Problem / empathy */}
      <Section tone="surface">
        <SectionHeading
          eyebrow="The problem"
          title="No two businesses are stuck on the same thing"
          lede="These are the ones we hear most. Yours might be none of them — that is what the first call is for."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {pains.map((p, i) => (
            <Reveal key={p.title} delay={i * 70}>
              <TiltCard>
                <span className="font-mono text-xs text-dim">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold text-ink">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{p.detail}</p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Services preview */}
      <Section>
        <SectionHeading
          eyebrow="Services"
          title="Starting points, not packages"
          lede="Most projects combine a few of these. Some end up as something that is not on this list at all — which is fine, because we build to the problem, not from a catalogue."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={i * 60}>
              <TiltCard href={`/services/${s.slug}`}>
                <div className="mb-5 inline-flex rounded-xl border border-hairline bg-surface-2 p-3 text-accent-bright shadow-[0_0_24px_-8px_rgba(59,130,246,0.5)]">
                  <ServiceIcon icon={s.icon} />
                </div>
                <h3 className="display text-xl text-ink">{s.name}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.short}</p>
                <p className="mt-5 font-mono text-xs text-accent-bright transition-transform duration-200 group-hover:translate-x-1">
                  Learn more →
                </p>
              </TiltCard>
            </Reveal>
          ))}
          <Reveal delay={services.length * 60}>
            <div className="flex h-full items-center justify-center rounded-2xl border border-dashed border-hairline-bright p-8 text-center">
              <div>
                <p className="display text-lg text-ink">Not sure which fits?</p>
                <p className="mt-2 text-sm text-muted">
                  That's what the free call is for.
                </p>
                <Button href="/contact" className="mt-5" variant="secondary">
                  Ask us
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="void">
        <SectionHeading eyebrow="Process" title="How it works" />
        <ol className="relative grid gap-5 sm:grid-cols-3">
          {/* Connector rail behind the steps */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-12 hidden h-px bg-gradient-to-r from-transparent via-hairline-bright to-transparent sm:block"
          />
          {steps.map((s, i) => (
            <Reveal key={s.n} as="li" delay={i * 100} className="relative">
              <div className="panel h-full rounded-2xl p-7">
                <span
                  aria-hidden="true"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent font-mono text-base font-medium text-on-accent shadow-[0_0_24px_-4px_rgba(96,165,250,0.6)]"
                >
                  {s.n}
                </span>
                <h3 className="mt-5 display text-xl text-ink">{s.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{s.detail}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </Section>

      {/* Social proof — real projects, not quotes */}
      <Section>
        <SectionHeading
          eyebrow="Selected work"
          title="Three businesses, nothing alike"
          lede="A vintage clothing seller, a trading card business, and a creative agency. Same two people, three completely different tools."
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 80}>
              <TiltCard href={`/portfolio/${p.slug}`}>
                <p className="font-mono text-xs text-dim">{p.client}</p>
                <h3 className="mt-3 display text-lg text-balance text-ink">
                  {p.title}
                </h3>
                <p className="mt-4 font-mono text-xs text-accent-bright transition-transform duration-200 group-hover:translate-x-1">
                  Read the story →
                </p>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
