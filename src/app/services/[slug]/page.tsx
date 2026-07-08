import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaSection } from "@/components/CtaSection";
import { getService, services } from "@/lib/services";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const service = getService((await params).slug);
  if (!service) return {};
  return { title: service.name, description: service.short };
}

export default async function ServicePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const service = getService((await params).slug);
  if (!service) notFound();

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: service.faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* What it is */}
      <Section className="pt-20">
        <div className="max-w-3xl">
          <div className="mb-6 inline-flex rounded-xl bg-sage-200 p-3 text-brand">
            <ServiceIcon icon={service.icon} />
          </div>
          <h1 className="font-display text-4xl font-semibold text-balance text-ink sm:text-5xl">
            {service.name}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-sage-700">
            {service.intro}
          </p>
          <Button href="/contact" size="lg" className="mt-8">
            Book a free call
          </Button>
        </div>
      </Section>

      {/* Who it's for */}
      <Section tone="cream">
        <SectionHeading eyebrow="Who it's for" title="This fits you if…" />
        <ul className="grid max-w-3xl gap-4">
          {service.whoFor.map((w) => (
            <li key={w} className="flex items-start gap-3 text-lg text-ink">
              <span
                aria-hidden="true"
                className="mt-1.5 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-marigold"
              />
              {w}
            </li>
          ))}
        </ul>
      </Section>

      {/* Use cases */}
      <Section>
        <SectionHeading
          eyebrow="Example use cases"
          title="What this looks like in real life"
        />
        <div className="grid gap-5 sm:grid-cols-3">
          {service.useCases.map((u) => (
            <div key={u.title} className="rounded-2xl bg-cream p-7">
              <h3 className="font-display text-lg font-semibold text-ink">
                {u.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sage-700">{u.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Outcomes */}
      <Section tone="sage">
        <SectionHeading eyebrow="Outcomes" title="What you get out of it" />
        <div className="grid gap-5 sm:grid-cols-3">
          {service.outcomes.map((o) => (
            <div
              key={o}
              className="rounded-2xl bg-cream p-6 font-display text-lg font-semibold text-ink"
            >
              {o}
            </div>
          ))}
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading eyebrow="Common questions" title="Fair questions, straight answers" />
        <div className="max-w-3xl space-y-4">
          {service.faq.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl bg-cream p-6 open:pb-6"
            >
              <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-brand transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-sage-700">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      <CtaSection
        title={`Curious what ${service.name.toLowerCase()} could do for you?`}
      />
    </>
  );
}
