import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaSection } from "@/components/CtaSection";
import { getProjects } from "@/lib/portfolio";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Client work from Kairon Solutions — real automations built for small businesses, with the results to show for it.",
};

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <>
      <Section className="pt-20">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected work"
          lede="A vintage clothing seller, a trading card business, and a creative agency. Nothing in common — which is the point."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {projects.map((c) => (
            <Card key={c.slug} href={`/portfolio/${c.slug}`}>
              {c.placeholder && (
                <p className="mb-3 inline-block rounded-full bg-accent-deep px-3 py-1 text-xs font-semibold text-on-accent">
                  Draft — write-up in progress
                </p>
              )}
              <p className="text-sm font-semibold uppercase tracking-wider text-dim">
                {c.sector}
              </p>
              <h2 className="mt-2 display text-2xl text-balance text-ink">
                {c.title}
              </h2>
              <p className="mt-3 leading-relaxed text-muted">{c.summary}</p>
              <p className="mt-4 text-sm font-semibold text-accent-bright">
                Read the story →
              </p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaSection title="Want results like these?" />
    </>
  );
}
