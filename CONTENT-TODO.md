# Content TODO — items needed from the client

Nothing marked `[PLACEHOLDER]` in the codebase may ship to production.
Search the repo for `[PLACEHOLDER]` and `TODO(client)` before launch.

| # | Item | Needed by | Status | Where it's used |
|---|------|-----------|--------|-----------------|
| 1 | Logo + brand assets | M1 | ⏳ Using text wordmark | `src/components/layout/Logo.tsx` |
| 2 | Confirm "kairos" name story | M3 | ⏳ Draft written, unconfirmed | `/about` |
| 3 | Product name + feature set + pricing/waitlist decision | M3 | ⏳ Waitlist CTA assumed | `/product` |
| 4 | Booking URL (Cal.com or Calendly) | M2 | ⏳ Placeholder — set `NEXT_PUBLIC_BOOKING_URL` | `src/lib/site.ts`, `/contact` |
| 5 | Contact details to publish (address/phone) | M2 | ⏳ Email only for now | Footer |
| 6 | Testimonials + case study material | M3–M4 | ⏳ 2 placeholder case studies + placeholder testimonials | `/work`, home |
| 7 | Founder bios + headshots | M3 | ⏳ Placeholder bios | `/about` |
| 8 | Domain name | M4 | ⏳ `kaironsolutions.com` assumed in `src/lib/site.ts` | metadata, sitemap |
| 9 | Sanity project ID | M3 | ⏳ Blog falls back to local seed drafts until set | `.env.local` (`NEXT_PUBLIC_SANITY_PROJECT_ID`) |
| 10 | Resend API key | M2 | ⏳ Form logs to console in dev until set | `.env.local` (`RESEND_API_KEY`) |

## Decisions already made (July 2026)

- **Palette:** Option E — "Sage & Marigold" (sage-tinted canvas `#EDF0E0`, deep sage `#3E5C3B`, marigold CTAs `#EDB92E`, pine text `#243020`)
- **Type:** Fraunces (display) + Figtree (body)
- **CMS:** Sanity, embedded studio at `/studio`
- **Form delivery:** API route + Resend → kairon.ai.solutions@gmail.com
- **Analytics:** Vercel Analytics with `form_submit` and `booking_click` events
