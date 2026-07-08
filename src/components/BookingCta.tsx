"use client";

import { track } from "@vercel/analytics";
import { site } from "@/lib/site";

/**
 * Renders the booking path for the contact page.
 * - With NEXT_PUBLIC_BOOKING_URL set: an embedded scheduler iframe + outbound link.
 * - Without it: a clearly-marked placeholder that still routes people to the form.
 * TODO(client): provide Cal.com/Calendly URL (CONTENT-TODO.md #4).
 */
export function BookingCta() {
  const url = site.bookingUrl;

  if (!url) {
    return (
      <div className="flex h-full flex-col justify-center rounded-2xl border-2 border-dashed border-sage-300 p-8 text-center">
        <p className="font-display text-xl font-semibold text-ink">
          Online booking is coming soon
        </p>
        <p className="mx-auto mt-3 max-w-xs text-sage-700">
          In the meantime, send us a message and we'll reply with a few times
          for your free discovery call.
        </p>
        <p className="mt-4 text-xs text-sage-500">[PLACEHOLDER — awaiting booking URL]</p>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col gap-4">
      <iframe
        src={url}
        title="Book a free discovery call"
        className="min-h-[560px] w-full rounded-2xl border border-sage-300 bg-cream"
      />
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => track("booking_click", { source: "contact_page" })}
        className="text-center text-sm font-semibold text-brand hover:underline"
      >
        Prefer a full page? Open the booking calendar →
      </a>
    </div>
  );
}
