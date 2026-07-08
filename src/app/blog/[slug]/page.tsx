import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PortableText } from "next-sanity";
import { Section } from "@/components/ui/Section";
import { CtaSection } from "@/components/CtaSection";
import { getPost, getPosts, readingTime } from "@/lib/blog";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const posts = await getPosts();
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const post = await getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      type: "article",
      publishedTime: post.publishedAt,
      authors: [post.author],
    },
  };
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const post = await getPost((await params).slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: { "@type": "Organization", name: post.author },
    publisher: { "@type": "Organization", name: site.name, url: site.url },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <Section className="pt-20">
        <article className="mx-auto max-w-2xl">
          <header>
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-sage-600">
              <span className="uppercase tracking-wider">{post.category}</span>
              <span aria-hidden="true">·</span>
              <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingTime(post.body)} min read</span>
              {post.draft && (
                <span className="rounded-full bg-marigold-light px-3 py-1 text-xs font-semibold text-on-marigold">
                  Draft
                </span>
              )}
            </div>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-balance text-ink sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 text-sm font-semibold text-sage-600">
              By {post.author}
            </p>
          </header>

          <div className="prose-kairon mt-10 space-y-5 text-lg leading-relaxed text-sage-700 [&_h2]:mt-10 [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-semibold [&_h2]:text-ink">
            <PortableText value={post.body} />
          </div>
        </article>
      </Section>
      <CtaSection title="Want this handled for your business?" />
    </>
  );
}
