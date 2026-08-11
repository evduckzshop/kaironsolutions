"use client";

import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";
import { sanityConfigured } from "@/sanity/env";

export default function StudioPage() {
  if (!sanityConfigured) {
    return (
      <div className="mx-auto max-w-xl px-6 py-24">
        <h1 className="display text-3xl text-ink">Studio isn&apos;t connected yet</h1>
        <ol className="mt-6 list-decimal space-y-3 pl-5 text-muted">
          <li>
            Create a free project at{" "}
            <a
              href="https://www.sanity.io/manage"
              className="font-semibold text-accent-bright underline"
            >
              sanity.io/manage
            </a>
          </li>
          <li>
            Add{" "}
            <code className="rounded bg-surface-2 px-1.5 py-0.5 text-sm">
              NEXT_PUBLIC_SANITY_PROJECT_ID=yourid
            </code>{" "}
            to <code className="rounded bg-surface-2 px-1.5 py-0.5 text-sm">.env.local</code>
          </li>
          <li>Restart the dev server and revisit /studio</li>
        </ol>
        <p className="mt-6 text-sm text-dim">
          Until then, the portfolio shows the local seed projects.
        </p>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
