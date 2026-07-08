import type { MetadataRoute } from "next";
import { services } from "@/lib/services";
import { caseStudies } from "@/lib/case-studies";
import { getPosts } from "@/lib/blog";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getPosts();

  const staticPages = [
    "",
    "/services",
    "/work",
    "/product",
    "/about",
    "/blog",
    "/contact",
  ].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.8,
  }));

  return [
    ...staticPages,
    ...services.map((s) => ({
      url: `${site.url}/services/${s.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    ...caseStudies.map((c) => ({
      url: `${site.url}/work/${c.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
    ...posts
      .filter((p) => !p.draft)
      .map((p) => ({
        url: `${site.url}/blog/${p.slug}`,
        lastModified: new Date(p.publishedAt),
        changeFrequency: "yearly" as const,
        priority: 0.6,
      })),
  ];
}
