"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24">
        <h1 className="font-display text-3xl font-semibold text-ink">
          Studio isn't connected yet
        </h1>
        <ol className="mt-6 list-decimal space-y-3 pl-5 text-sage-700">
          <li>
            Create a free project at{" "}
            <a
              href="https://www.sanity.io/manage"
              className="font-semibold text-brand underline"
            >
              sanity.io/manage
            </a>
          </li>
          <li>
            Add <code className="rounded bg-sage-200 px-1.5 py-0.5 text-sm">NEXT_PUBLIC_SANITY_PROJECT_ID=yourid</code>{" "}
            to <code className="rounded bg-sage-200 px-1.5 py-0.5 text-sm">.env.local</code>
          </li>
          <li>Restart the dev server and revisit /studio</li>
        </ol>
        <p className="mt-6 text-sm text-sage-600">
          Until then, the blog shows the local seed drafts.
        </p>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
