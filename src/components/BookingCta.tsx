"use client";

import { track } from "@vercel/analytics";
import { site } from "@/lib/site";

/**
 * Renders the booking path for the contact page.
 * - With NEXT_PUBLIC_BOOKING_URL set: an embedded scheduler iframe + outbound link.
 * - Without it: a finished-looking panel that routes people to the form instead.
 * TODO(client): provide Cal.com/Calendly URL (CONTENT-TODO.md #4).
 */
export function BookingCta() {
  const url = site.bookingUrl;

  if (!url) {
    return (
      <div className="panel flex h-full flex-col justify-center rounded-2xl p-8 text-center">
        <p className="display text-xl text-ink">Prefer to talk it through?</p>
        <p className="mx-auto mt-3 max-w-xs text-muted">
          Send us a message and we will reply with a few times for your free
          30-minute discovery call.
        </p>
        <p className="mt-5 font-mono text-xs text-dim">
          Usually within one business day
        </p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <iframe
        src={url}
        title="Book a free discovery call"
        className="min-h-[560px] w-full rounded-2xl border border-hairline-bright bg-surface"
      />
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("booking_click", { source: "contact_page" })}
        className="text-center text-sm font-semibold text-accent-bright hover:underline"
      >
        Prefer a full page? Open the booking calendar →
      </a>
    </div>
  );
}
