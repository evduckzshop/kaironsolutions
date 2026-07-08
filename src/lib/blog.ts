import { groq, type PortableTextBlock } from "next-sanity";
import { sanityClient } from "@/sanity/client";
import { sanityConfigured } from "@/sanity/env";
import { seedPosts } from "./seed-posts";

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  author: string;
  publishedAt: string;
  draft: boolean;
  body: PortableTextBlock[];
};

const postFields = groq`{
  "slug": slug.current,
  title,
  excerpt,
  "category": coalesce(category->title, "General"),
  "author": coalesce(author->name, "Kairon Solutions"),
  "publishedAt": coalesce(publishedAt, _createdAt),
  "draft": false,
  body
}`;

export async function getPosts(): Promise<BlogPost[]> {
  if (!sanityConfigured) return seedPosts;
  const posts = await sanityClient.fetch<BlogPost[]>(
    groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) ${postFields}`,
    {},
    { next: { revalidate: 60 } }
  );
  // Fall back to seed drafts until the first real post is published
  return posts.length > 0 ? posts : seedPosts;
}

export async function getPost(slug: string): Promise<BlogPost | undefined> {
  const posts = await getPosts();
  return posts.find((p) => p.slug === slug);
}

export function readingTime(body: PortableTextBlock[]): number {
  const words = body
    .flatMap((b) => ("children" in b && Array.isArray(b.children) ? b.children : []))
    .map((c) => (typeof c.text === "string" ? c.text : ""))
    .join(" ")
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}
