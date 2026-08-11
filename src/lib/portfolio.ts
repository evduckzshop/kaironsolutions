import { groq } from "next-sanity";
import { sanityClient } from "@/sanity/client";
import { sanityConfigured } from "@/sanity/env";
import { seedProjects } from "./seed-projects";

export type Project = {
  slug: string;
  client: string;
  sector: string;
  title: string;
  summary: string;
  context: string;
  problem: string;
  built: string[];
  results: { stat: string; label: string }[];
  /** True only for the local seed examples — renders a visible "example" banner. */
  placeholder: boolean;
};

const projectFields = groq`{
  "slug": slug.current,
  client,
  sector,
  title,
  summary,
  context,
  problem,
  "built": coalesce(built, []),
  "results": coalesce(results[]{stat, label}, []),
  "placeholder": false
}`;

export async function getProjects(): Promise<Project[]> {
  if (!sanityConfigured) return seedProjects;
  const projects = await sanityClient.fetch<Project[]>(
    groq`*[_type == "project" && defined(slug.current)] | order(coalesce(completedAt, _createdAt) desc) ${projectFields}`,
    {},
    { next: { revalidate: 60 } }
  );
  // Fall back to the seed examples until the first real project is published
  return projects.length > 0 ? projects : seedProjects;
}

export async function getProject(slug: string): Promise<Project | undefined> {
  const projects = await getProjects();
  return projects.find((p) => p.slug === slug);
}
