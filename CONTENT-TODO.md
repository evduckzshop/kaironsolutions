# Content TODO — items needed from the client

Nothing marked `[PLACEHOLDER]` in the codebase may ship to production.
Search the repo for `[PLACEHOLDER]` and `TODO(client)` before launch.

| # | Item | Needed by | Status | Where it's used |
|---|------|-----------|--------|-----------------|
**No `[PLACEHOLDER]` strings remain in the codebase.** Everything below is an
improvement, not a gap — the site reads as finished without any of it.

## Would strengthen the site

| # | Item | Status | Where it's used |
|---|------|--------|-----------------|
| 6d | Measured result figures | Results state *what* changed, not by how much. A real "~6 hrs/wk" would be stronger than "Hours saved every week" | `/portfolio/*` |
| 6f | Real client testimonials | Invented quotes were deleted; home shows real projects instead | home |

## Nice to have

| # | Item | Status | Where it's used |
|---|------|--------|-----------------|
| 1 | Logo + brand assets | Mono wordmark is the intended mark for now | `src/components/layout/Logo.tsx` |
| 2 | Confirm "kairos" name story | Draft written, unconfirmed | `/about` |
| 4 | Booking URL (Cal.com or Calendly) | Panel routes to the form instead; set `NEXT_PUBLIC_BOOKING_URL` to swap in a scheduler | `src/lib/site.ts`, `/contact` |
| 5 | Contact details to publish (address/phone) | Email only | Footer |
| 6e | Written permission to name Hiraya + Muse Market | Matthew confirmed verbal OK for all three; get it in writing (EVduckzShop is in-house, no permission needed) | `/portfolio` |
| 7 | Founder photos | ✅ Done — `public/team/`. Matthew and Justin share equal credit, no role split | `/about` |
| 8 | Domain name | `kaironsolutions.com` assumed | metadata, sitemap |
| 9 | Sanity project ID | Portfolio falls back to local seed projects | `.env.local` |
| 10 | Resend API key | Form logs to console until set | `.env.local` |

Item 3 (product name/pricing) was dropped when the Product page was removed — the
product work is per-client, so it lives in the portfolio instead.

## Decisions already made (July 2026)

- ~~**Palette:** Option E — "Sage & Marigold"~~ (superseded August 2026, see below)
- ~~**Type:** Fraunces (display) + Figtree (body)~~ (superseded August 2026, see below)
- **CMS:** Sanity, embedded studio at `/studio`
- **Form delivery:** API route + Resend → kairon.ai.solutions@gmail.com
- **Analytics:** Vercel Analytics with `form_submit` and `booking_click` events

## Decisions made August 2026

- **Site map trimmed:** Work → **Portfolio**; Product and Blog pages removed.
  Nav is now Services / Portfolio / About / Contact.
- **Sanity repointed** from blog posts to **portfolio projects** (`project` schema
  in `src/sanity/schema.ts`) so Justin can publish client work from `/studio`
  without code. Local seed examples in `src/lib/seed-projects.ts` serve as the
  fallback until the first real project is published.
- **Visual direction:** dark modern-tech treatment, CSS-based depth and parallax
  (no WebGL), restrained scroll-reveal motion.
- **Palette:** "Signal Blue" — canvas `#080B12`, surfaces `#101725`/`#18202F`,
  accent `#3B82F6`, bright `#60A5FA`, white-on-blue CTAs. Sage and marigold are
  gone. CTAs and accent chips carry a slight gradient rather than a flat fill.
- **Type:** Geist (display + body) + Geist Mono (eyebrows, stats, labels).
- **Voice:** short and flat. No wordplay in headings. The hero is
  "We automate your busywork." The gradient headline treatment was removed —
  rounded geometric type plus gradient text was reading as AI-generated.
