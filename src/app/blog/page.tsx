import type { Metadata } from "next";
import Link from "next/link";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { getPosts, readingTime } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Plain-English guides to automation for small businesses — what to automate, what it costs, and what to skip.",
};

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function DraftBadge() {
  return (
    <span className="inline-block rounded-full bg-marigold-light px-3 py-1 text-xs font-semibold text-on-marigold">
      Draft
    </span>
  );
}

export default async function BlogPage() {
  const posts = await getPosts();
  const [featured, ...rest] = posts;

  return (
    <Section className="pt-20">
      <SectionHeading
        eyebrow="Blog"
        title="Plain answers about automation"
        lede="No hype, no jargon — just what works for small businesses, what it costs, and what to skip."
      />

      {featured && (
        <Link
          href={`/blog/${featured.slug}`}
          className="block rounded-2xl bg-brand p-8 transition-transform duration-150 hover:-translate-y-1 sm:p-12"
        >
          <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-sage-300">
            <span className="uppercase tracking-wider">{featured.category}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(featured.publishedAt)}</span>
            <span aria-hidden="true">·</span>
            <span>{readingTime(featured.body)} min read</span>
            {featured.draft && <DraftBadge />}
          </div>
          <h2 className="mt-4 max-w-2xl font-display text-3xl font-semibold text-balance text-cream sm:text-4xl">
            {featured.title}
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-sage-300">
            {featured.excerpt}
          </p>
          <p className="mt-6 font-semibold text-marigold-light">Read the post →</p>
        </Link>
      )}

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {rest.map((p) => (
          <Card key={p.slug} href={`/blog/${p.slug}`}>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-sage-600">
              <span className="uppercase tracking-wider">{p.category}</span>
              <span aria-hidden="true">·</span>
              <span>{readingTime(p.body)} min read</span>
              {p.draft && <DraftBadge />}
            </div>
            <h2 className="mt-3 font-display text-2xl font-semibold text-balance text-ink">
              {p.title}
            </h2>
            <p className="mt-3 leading-relaxed text-sage-700">{p.excerpt}</p>
            <p className="mt-4 text-sm font-semibold text-brand">Read the post →</p>
          </Card>
        ))}
      </div>
    </Section>
  );
}
