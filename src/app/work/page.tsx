import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaSection } from "@/components/CtaSection";
import { caseStudies } from "@/lib/case-studies";

export const metadata: Metadata = {
  title: "Our Work",
  description:
    "Case studies from Kairon Solutions — real automations built for small businesses, with the results to show for it.",
};

export default function WorkPage() {
  return (
    <>
      <Section className="pt-20">
        <SectionHeading
          eyebrow="Our work"
          title="Automations that earned their keep"
          lede="Every project starts with a time problem and ends with a number. Here's what that looks like."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {caseStudies.map((c) => (
            <Card key={c.slug} href={`/work/${c.slug}`}>
              {c.placeholder && (
                <p className="mb-3 inline-block rounded-full bg-marigold-light px-3 py-1 text-xs font-semibold text-on-marigold">
                  Example study — real case studies coming soon
                </p>
              )}
              <p className="text-sm font-semibold uppercase tracking-wider text-sage-600">
                {c.sector}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-balance text-ink">
                {c.title}
              </h2>
              <p className="mt-3 leading-relaxed text-sage-700">{c.summary}</p>
              <p className="mt-4 text-sm font-semibold text-brand">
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
