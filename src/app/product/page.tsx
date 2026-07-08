import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Section, SectionHeading } from "@/components/ui/Section";

// TODO(client): confirm final product name, feature set, and pricing/waitlist
// decision before launch (CONTENT-TODO.md #3). Copy below assumes a waitlist.

export const metadata: Metadata = {
  title: "Product — Voice inventory for resellers",
  description:
    "Kairon's speech-to-text inventory app for vintage, thrift, and resale vendors. Describe an item out loud, get a structured inventory record.",
};

const features = [
  {
    title: "Speak, don't type",
    detail:
      "Describe each item naturally — brand, size, condition, price. The app does the structuring.",
  },
  {
    title: "Clean, structured records",
    detail:
      "Every item becomes consistent inventory data: fields filled, formatted, and ready to use.",
  },
  {
    title: "CSV export",
    detail:
      "Download your inventory as a CSV that drops straight into spreadsheets, stores, and marketplaces.",
  },
  {
    title: "Built for the sorting table",
    detail:
      "Designed for how resellers actually work — one hand on the garment, phone propped up nearby.",
  },
];

const faq = [
  {
    q: "What platforms will it run on?",
    a: "It's a mobile app first — log items right where you sort them. A companion web view is planned.",
  },
  {
    q: "How much will it cost?",
    a: "Pricing is being finalized. Join the waitlist and you'll be first to know — early users get founding-member pricing.",
  },
  {
    q: "Does it work with my store platform?",
    a: "The CSV export works with anything that imports spreadsheets. Direct integrations are on the roadmap — tell us which platform you use when you join.",
  },
  {
    q: "What if it mishears me?",
    a: "You always see the structured record before saving, and fixing a field takes one tap. It learns your common brands and terms over time.",
  },
];

export default function ProductPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero */}
      <Section className="pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-sage-600">
              {/* [PLACEHOLDER] Product name pending (CONTENT-TODO.md #3) */}
              In development — for vintage, thrift & resale vendors
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight text-balance text-ink sm:text-5xl">
              Your inventory, logged as fast as you can talk.
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-sage-700">
              Describe an item out loud. Get a clean, structured inventory
              record — ready to export as CSV to your store, spreadsheet, or
              marketplace.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href="/contact" size="lg">
                Join the waitlist
              </Button>
              <Button href="/contact" size="lg" variant="secondary">
                Ask a question
              </Button>
            </div>
          </div>

          {/* [PLACEHOLDER] Real product screenshot pending (CONTENT-TODO.md #3) */}
          <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-ink p-3">
            <div className="rounded-[1.6rem] bg-canvas p-5">
              <div className="flex items-center justify-between">
                <p className="font-display font-semibold text-ink">New item</p>
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-marigold">
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#3c2e05"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <rect x="9" y="3" width="6" height="11" rx="3" />
                    <path d="M5 11a7 7 0 0 0 14 0M12 18v3" />
                  </svg>
                </span>
              </div>
              <p className="mt-4 rounded-xl bg-sage-200 p-4 font-display text-ink">
                “Wool coat, camel, medium, small mark on left cuff, forty-five
                dollars”
              </p>
              <div className="mt-4 space-y-2 text-sm">
                {[
                  ["Item", "Wool coat"],
                  ["Color", "Camel"],
                  ["Size", "M"],
                  ["Condition", "Good — mark on left cuff"],
                  ["Price", "$45.00"],
                ].map(([k, v]) => (
                  <div
                    key={k}
                    className="flex justify-between rounded-lg bg-cream px-3 py-2"
                  >
                    <span className="text-sage-600">{k}</span>
                    <span className="font-semibold text-ink">{v}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* Problem */}
      <Section tone="cream">
        <SectionHeading
          eyebrow="The problem"
          title="Listing is where reselling time goes to die"
          lede="You can source fifty great pieces in a morning — then spend three evenings typing them in. Every untyped item is money sitting in a bin instead of being live in your store."
        />
      </Section>

      {/* Features */}
      <Section>
        <SectionHeading eyebrow="Key features" title="Made for how you actually work" />
        <div className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title} className="rounded-2xl bg-cream p-7">
              <h3 className="font-display text-xl font-semibold text-ink">
                {f.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sage-700">{f.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Waitlist CTA */}
      <Section tone="dark">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-semibold text-balance text-cream sm:text-4xl">
            Be first in line
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-sage-300">
            The app is in active development with a paywall launch planned.
            Waitlist members get early access and founding-member pricing.
          </p>
          <Button href="/contact" size="lg" className="mt-8">
            Join the waitlist
          </Button>
        </div>
      </Section>

      {/* FAQ */}
      <Section>
        <SectionHeading eyebrow="Questions" title="Before you ask" />
        <div className="max-w-3xl space-y-4">
          {faq.map((f) => (
            <details key={f.q} className="group rounded-2xl bg-cream p-6">
              <summary className="cursor-pointer list-none font-semibold text-ink marker:content-none">
                <span className="flex items-center justify-between gap-4">
                  {f.q}
                  <span
                    aria-hidden="true"
                    className="text-brand transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 leading-relaxed text-sage-700">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>
    </>
  );
}
