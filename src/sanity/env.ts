// TODO(client): create a Sanity project at sanity.io/manage and set
// NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local (CONTENT-TODO.md #9).
// Until then the portfolio serves the local seed projects in src/lib/seed-projects.ts.

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ?? "";
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
export const apiVersion = "2026-07-01";
export const sanityConfigured = projectId.length > 0;
