# Kairon Solutions — Website Project Specification

**Prepared for:** Claude Code
**Client:** Kairon Solutions (co-founders: Matthew Tran, Justin Nguyen)
**Date:** July 2026
**Version:** 1.0

---

## 1. Project Overview

Kairon Solutions is an AI workflow automation agency serving small businesses. The company's mission is to eliminate repetitive tasks so small business owners can reclaim their time and focus on the work that actually grows their business.

This project is a full marketing website with a blog/CMS. It must accomplish three things simultaneously:

1. **Lead generation** — drive visitors to book a discovery call
2. **Credibility** — showcase services and past/example work
3. **Product marketing** — feature Kairon's productized offerings (see §5, Product page)

**Target audience:** Small business owners and operators (retail, e-commerce, local services, events, resellers). Assume they are *non-technical* and skeptical of AI hype. Copy and design must feel human, practical, and outcome-focused — never jargon-heavy.

**Brand personality:** Warm, approachable, clean. Kairon should feel like a trusted local partner who happens to be great with technology — NOT a cold, futuristic "AI startup." Avoid the generic AI-agency aesthetic (dark mode, neon gradients, robot imagery, particle animations).

---

## 2. Tech Stack

**Claude Code: you are expected to recommend and justify the final stack before writing code.** Constraints and preferences:

- **Framework:** Next.js (App Router) preferred — the team already deploys Next.js projects and is comfortable maintaining them.
- **Hosting:** Vercel.
- **Styling:** Tailwind CSS.
- **Blog/CMS:** Open decision. Evaluate and recommend one of:
  - Sanity (team has prior experience from another project)
  - MDX files in-repo (simplest, no external service, requires a commit to publish)
  - Another headless CMS if there's a compelling reason
  - Decision criteria: a non-developer co-founder should be able to publish a blog post without touching code. Weight that heavily.
- **Forms:** Recommend a delivery mechanism for the contact form (e.g., Resend, a form service, or an API route + email provider). Spam protection required (honeypot at minimum; avoid CAPTCHAs that hurt conversion).
- **Analytics:** Recommend a lightweight, privacy-friendly option (e.g., Vercel Analytics or Plausible).
- **TypeScript** throughout.

Present your stack recommendation with brief reasoning *before* scaffolding the project.

---

## 3. Site Map

```
/                     Home
/services             Services overview
/services/[slug]      Individual service pages (5)
/work                 Case studies / portfolio
/work/[slug]          Individual case study pages
/product              Product page (see §5)
/about                About / team
/blog                 Blog index
/blog/[slug]          Blog posts
/contact              Contact + booking
```

Global elements: header nav, footer (contact info, socials, legal links), and a persistent "Book a Free Call" CTA button in the header.

---

## 4. Page-by-Page Requirements

### 4.1 Home
- **Hero:** Clear value proposition in plain English. Working direction (refine with client): *"Stop doing the same task twice. Kairon builds AI automations that give small businesses their time back."* Primary CTA: "Book a Free Call." Secondary CTA: "See Our Work."
- **Problem/empathy section:** Speak to the pain of repetitive admin work (inventory entry, email follow-ups, scheduling, data entry).
- **Services preview:** Cards linking to the 5 service pages.
- **How it works:** Simple 3-step process (e.g., Discovery call → We build it → You get your time back).
- **Social proof:** Testimonials and/or client logos. `TODO(client): provide testimonials — use tasteful placeholders until supplied.`
- **Featured case study or product highlight.**
- **Final CTA section** repeating the booking call to action.

### 4.2 Services (overview + 5 detail pages)
The five services to feature:

1. **Workflow Automation** — connecting tools, eliminating manual data entry, automating repetitive back-office processes
2. **Email Marketing Automation** — automated campaigns, sequences, and list management (e.g., Mailchimp-based workflows)
3. **AI Chatbots & Agents** — customer-facing and internal assistants
4. **Custom AI App Development** — bespoke tools (e.g., speech-to-text inventory logging, internal dashboards)
5. **Website & Brand Building** — small business websites and brand presence

Each service detail page follows a consistent template: what it is (plain English) → who it's for → example use cases → outcomes/benefits → mini FAQ → CTA to book a call.

### 4.3 Work / Case Studies
- Grid of case study cards. Each case study page: client context → problem → what Kairon built → results (quantified where possible) → CTA.
- `TODO(client): supply 2–3 initial case studies.` Until supplied, build the template with 2 realistic placeholder studies clearly marked as placeholders in the code (not shipped to production with fake claims).

### 4.4 Product
- Dedicated page marketing Kairon's productized offering: a speech-to-text inventory app for vintage/thrift/resale vendors (voice input → structured inventory CSV; mobile app with paywall in development).
- `TODO(client): confirm final product name and current feature set before writing this page's copy.`
- Structure: hero with product screenshot/mockup → problem it solves → key features → pricing or "join waitlist" CTA (confirm which with client) → FAQ.

### 4.5 About
- Company story: why "Kairon" — the name draws on the Greek concept of *kairos*, the opportune moment; Kairon exists to give small businesses their moments back by removing repetitive work. `TODO(client): confirm/refine name story.`
- Founder bios and photos for Matthew Tran and Justin Nguyen. `TODO(client): bios + headshots.`
- Values: practical over hype-driven, small-business-first, plain-English communication.

### 4.6 Blog
- Index with featured post, then reverse-chronological grid. Categories/tags supported.
- Post pages: clean reading layout, estimated read time, author, share-friendly metadata.
- Seed with 2–3 draft posts marked as drafts (topics: "5 tasks your small business should automate first," "What AI automation actually costs," "Do you need a chatbot?").

### 4.7 Contact
- **Two conversion paths side by side:**
  1. Contact form: name, email, business name, "what's eating your time?" message field. Sends to `TODO(client): confirm destination email`.
  2. Booking link/embed for a free discovery call. `TODO(client): provide Cal.com/Calendly URL.` Build so an embed or a styled outbound link both work.
- Business contact details in footer. `TODO(client): confirm which address/phone/email to publish, if any.`

---

## 5. Design Direction

- **Mood:** Warm, approachable, clean, light. Trustworthy neighbor with serious technical chops.
- **Color:** Light background. Warm accent palette (e.g., warm amber/terracotta or a warm green paired with deep charcoal text) — Claude Code to propose 2 palette options for client approval before building. `TODO(client): provide logo and any existing brand colors; if none exist, palette proposal becomes the de facto brand.`
- **Typography:** Friendly but professional. A humanist sans or a serif/sans pairing. No default-looking system fonts, no overused startup fonts if avoidable.
- **Imagery:** Real-feeling photography or warm illustration. **Prohibited:** robot imagery, glowing brains, matrix/circuit motifs, dark neon gradients.
- **Motion:** Subtle and purposeful only (fade-ins, gentle hovers). No scroll-jacking.
- **Layout:** Generous whitespace, clear hierarchy, short line lengths for readability.

---

## 6. Functional Requirements

- Fully responsive (mobile-first — most small business owners will visit from a phone).
- Contact form with server-side validation, spam protection, and success/error states.
- Blog publishing workflow usable by a non-developer (per §2 CMS decision).
- SEO: per-page metadata, Open Graph images, sitemap.xml, robots.txt, semantic HTML, structured data (Organization, Article for blog posts, FAQ where used).
- Analytics installed with basic conversion events (form submit, booking link click).
- Accessibility: WCAG 2.1 AA intent — proper contrast, keyboard navigation, alt text, focus states.
- Performance: Lighthouse 90+ on mobile for Performance, Accessibility, Best Practices, SEO. Optimized images (next/image), minimal client-side JS.

---

## 7. Out of Scope (v1)

- Client login portal or dashboard
- E-commerce / payments
- Multi-language support
- Live chat widget (may add later)
- The product's app itself (this site only *markets* it)

---

## 8. Milestones

1. **M1 — Foundation:** Stack recommendation approved; repo scaffolded; design tokens (colors, type, spacing) and core components (header, footer, buttons, cards) built; deployed to Vercel preview.
2. **M2 — Core pages:** Home, Services (overview + 5 detail pages), Contact with working form + booking link.
3. **M3 — Content systems:** Blog/CMS wired up with seed drafts; Work/case-study template with placeholders; Product and About pages.
4. **M4 — Polish & launch:** SEO, analytics, accessibility pass, performance tuning, cross-device QA, production deploy + custom domain. `TODO(client): confirm domain.`

Pause for client review/approval at the end of each milestone.

---

## 9. Working Instructions for Claude Code

- Ask clarifying questions before starting any milestone if requirements are ambiguous — do not guess on brand-critical decisions (name story, product naming, pricing).
- Propose the stack (§2) and two design palettes (§5) as the very first deliverable; wait for approval.
- All placeholder content must be clearly marked (`[PLACEHOLDER]`) and tracked in a `CONTENT-TODO.md` file at the repo root so nothing fake ships to production.
- Keep components reusable and the codebase simple enough for a small team to maintain.
- Commit in logical increments with clear messages; keep the Vercel preview deploy green.

---

## 10. Open Items for the Client

| # | Item | Needed by |
|---|------|-----------|
| 1 | Logo + any existing brand assets/colors | M1 |
| 2 | Confirm name story for About page | M3 |
| 3 | Product name + feature set + pricing/waitlist decision | M3 |
| 4 | Booking URL (Cal.com or Calendly) | M2 |
| 5 | Contact form destination email | M2 |
| 6 | Testimonials + case study material | M3–M4 |
| 7 | Founder bios + headshots | M3 |
| 8 | Domain name | M4 |
