import type { Metadata } from "next";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaSection } from "@/components/CtaSection";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Workflow automation, email marketing, AI chatbots, custom AI apps, and websites — five practical ways Kairon gives small businesses their time back.",
};

export default function ServicesPage() {
  return (
    <>
      <Section className="pt-20">
        <SectionHeading
          eyebrow="Services"
          title="Starting points, not packages"
          lede="These are the tools we reach for most, not a menu to choose from. We find the task eating the most of your week and fix that first — even if the answer ends up being something none of these describe."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <Card key={s.slug} href={`/services/${s.slug}`}>
              <div className="mb-4 inline-flex rounded-xl bg-surface-2 p-3 text-accent-bright">
                <ServiceIcon icon={s.icon} />
              </div>
              <h2 className="display text-2xl text-ink">
                {s.name}
              </h2>
              <p className="mt-2 leading-relaxed text-muted">{s.short}</p>
              <p className="mt-4 text-sm font-semibold text-accent-bright">
                Learn more →
              </p>
            </Card>
          ))}
        </div>
      </Section>
      <CtaSection />
    </>
  );
}
