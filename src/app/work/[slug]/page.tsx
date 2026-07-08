import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaSection } from "@/components/CtaSection";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = getCaseStudy((await params).slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const study = getCaseStudy((await params).slug);
  if (!study) notFound();

  return (
    <>
      <Section className="pt-20">
        <div className="max-w-3xl">
          {study.placeholder && (
            <p className="mb-6 inline-block rounded-full bg-marigold-light px-4 py-1.5 text-sm font-semibold text-on-marigold">
              Example study — illustrative scenario, real case studies coming soon
            </p>
          )}
          <p className="text-sm font-semibold uppercase tracking-wider text-sage-600">
            {study.client} · {study.sector}
          </p>
          <h1 className="mt-3 font-display text-4xl font-semibold text-balance text-ink sm:text-5xl">
            {study.title}
          </h1>
        </div>

        <div className="mt-12 grid max-w-3xl gap-10">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              The client
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-sage-700">
              {study.context}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              The problem
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-sage-700">
              {study.problem}
            </p>
          </div>
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              What we built
            </h2>
            <ul className="mt-4 space-y-3">
              {study.built.map((b) => (
                <li key={b} className="flex items-start gap-3 text-lg text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-marigold"
                  />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="sage">
        <SectionHeading eyebrow="Results" title="The numbers that matter" />
        <div className="grid gap-5 sm:grid-cols-3">
          {study.results.map((r) => (
            <div key={r.label} className="rounded-2xl bg-cream p-7 text-center">
              <p className="font-display text-4xl font-semibold text-brand">
                {r.stat}
              </p>
              <p className="mt-2 font-medium text-sage-700">{r.label}</p>
            </div>
          ))}
        </div>
      </Section>

      <CtaSection title="What would this look like for your business?" />
    </>
  );
}
