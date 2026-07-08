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
          title="Practical automation, picked for your business"
          lede="No packages, no bloat. We find the task that eats the most of your week and fix that first. Here's the toolkit we draw from."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {services.map((s) => (
            <Card key={s.slug} href={`/services/${s.slug}`}>
              <div className="mb-4 inline-flex rounded-xl bg-sage-200 p-3 text-brand">
                <ServiceIcon icon={s.icon} />
              </div>
              <h2 className="font-display text-2xl font-semibold text-ink">
                {s.name}
              </h2>
              <p className="mt-2 leading-relaxed text-sage-700">{s.short}</p>
              <p className="mt-4 text-sm font-semibold text-brand">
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
