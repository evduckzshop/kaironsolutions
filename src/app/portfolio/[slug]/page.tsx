import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Section, SectionHeading } from "@/components/ui/Section";
import { CtaSection } from "@/components/CtaSection";
import { getProject, getProjects } from "@/lib/portfolio";

export async function generateStaticParams() {
  const projects = await getProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const study = await getProject((await params).slug);
  if (!study) return {};
  return { title: study.title, description: study.summary };
}

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const study = await getProject((await params).slug);
  if (!study) notFound();

  return (
    <>
      <Section className="pt-20">
        <div className="max-w-3xl">
          {study.placeholder && (
            <p className="mb-6 inline-block rounded-full bg-accent-deep px-4 py-1.5 text-sm font-semibold text-on-accent">
              Draft — write-up in progress, not approved for publication
            </p>
          )}
          <p className="text-sm font-semibold uppercase tracking-wider text-dim">
            {study.client} · {study.sector}
          </p>
          <h1 className="mt-3 display text-4xl text-balance text-ink sm:text-5xl">
            {study.title}
          </h1>
        </div>

        <div className="mt-12 grid max-w-3xl gap-10">
          <div>
            <h2 className="display text-2xl text-ink">
              The client
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              {study.context}
            </p>
          </div>
          <div>
            <h2 className="display text-2xl text-ink">
              The problem
            </h2>
            <p className="mt-3 text-lg leading-relaxed text-muted">
              {study.problem}
            </p>
          </div>
          <div>
            <h2 className="display text-2xl text-ink">
              What we built
            </h2>
            <ul className="mt-4 space-y-3">
              {study.built.map((b) => (
                <li key={b} className="flex items-start gap-3 text-lg text-ink">
                  <span
                    aria-hidden="true"
                    className="mt-2 inline-block h-2.5 w-2.5 shrink-0 rounded-full bg-accent"
                  />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* A project with no measured results yet simply omits the section,
          rather than rendering an empty grid under a "What changed" heading. */}
      {study.results.length > 0 && (
        <Section tone="void">
          <SectionHeading eyebrow="Results" title="What changed" />
          {/* Column count follows the number of results so two never leave a hole */}
          <div
            className={`grid gap-5 ${
              study.results.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"
            }`}
          >
            {study.results.map((r) => (
              <div key={r.label} className="rounded-2xl bg-surface p-7 text-center">
                <p className="display text-4xl text-accent-bright">{r.stat}</p>
                <p className="mt-2 font-medium text-muted">{r.label}</p>
              </div>
            ))}
          </div>
        </Section>
      )}

      <CtaSection title="What would this look like for your business?" />
    </>
  );
}
