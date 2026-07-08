import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ServiceIcon } from "@/components/ServiceIcon";
import { CtaSection } from "@/components/CtaSection";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${site.name} — AI automation for small businesses`,
  description:
    "Stop doing the same task twice. Kairon builds AI automations that give small businesses their time back — workflow automation, chatbots, custom tools, and more.",
};

const pains = [
  {
    title: "Inventory entry",
    detail: "Typing the same item details into three different systems.",
  },
  {
    title: "Email follow-ups",
    detail: "Meaning to follow up with customers — and forgetting half of them.",
  },
  {
    title: "Scheduling ping-pong",
    detail: "Six messages back and forth just to lock in one appointment.",
  },
  {
    title: "Copy-paste data entry",
    detail: "Moving numbers from emails to spreadsheets, again and again.",
  },
];

const steps = [
  {
    n: "1",
    title: "Discovery call",
    detail:
      "A free 30-minute chat about where your hours actually go. Plain English, no sales pressure.",
  },
  {
    n: "2",
    title: "We build it",
    detail:
      "We design and build the automation, test it with your real work, and adjust until it fits.",
  },
  {
    n: "3",
    title: "You get your time back",
    detail:
      "The busywork runs itself. You focus on customers, product, and growth — the work that matters.",
  },
];

// [PLACEHOLDER] Testimonials pending client (CONTENT-TODO.md #6).
const testimonials = [
  {
    quote:
      "The hours I used to spend on order entry every evening are just… gone. I actually close the laptop at 6 now.",
    name: "Placeholder — retail owner",
  },
  {
    quote:
      "They explained everything in normal words, built exactly what we needed, and nothing broke. That's rare.",
    name: "Placeholder — services business",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <Section className="pt-20 sm:pt-28">
        <div className="max-w-3xl">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-sage-600">
            AI workflow automation for small businesses
          </p>
          <h1 className="font-display text-4xl font-semibold leading-tight text-balance text-ink sm:text-6xl">
            Stop doing the same task twice.
          </h1>
          <p className="mt-6 max-w-2xl text-xl leading-relaxed text-sage-700">
            Kairon builds AI automations that give small businesses their time
            back — so you can spend your day growing the business, not
            retyping data.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact" size="lg">
              Book a free call
            </Button>
            <Button href="/work" size="lg" variant="secondary">
              See our work
            </Button>
          </div>
        </div>
      </Section>

      {/* Problem / empathy */}
      <Section tone="cream">
        <SectionHeading
          eyebrow="Sound familiar?"
          title="You didn't start a business to do data entry."
          lede="Every week, hours disappear into repetitive admin. It's not hard work — it's just endless. And it's exactly the kind of work software should be doing for you."
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {pains.map((p) => (
            <div key={p.title} className="rounded-2xl bg-sage-100 p-6">
              <h3 className="font-semibold text-ink">{p.title}</h3>
              <p className="mt-2 text-sage-700">{p.detail}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Services preview */}
      <Section>
        <SectionHeading
          eyebrow="What we do"
          title="Five ways we hand you your time back"
          lede="Every engagement starts with the question: what's eating your week? Then we pick the right tool for the job."
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Card key={s.slug} href={`/services/${s.slug}`}>
              <div className="mb-4 inline-flex rounded-xl bg-sage-200 p-3 text-brand">
                <ServiceIcon icon={s.icon} />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">
                {s.name}
              </h3>
              <p className="mt-2 leading-relaxed text-sage-700">{s.short}</p>
              <p className="mt-4 text-sm font-semibold text-brand">
                Learn more →
              </p>
            </Card>
          ))}
          <div className="flex items-center justify-center rounded-2xl border-2 border-dashed border-sage-300 p-8 text-center">
            <div>
              <p className="font-display text-lg font-semibold text-ink">
                Not sure which fits?
              </p>
              <p className="mt-2 text-sm text-sage-700">
                That's what the free call is for.
              </p>
              <Button href="/contact" className="mt-4" variant="secondary">
                Ask us
              </Button>
            </div>
          </div>
        </div>
      </Section>

      {/* How it works */}
      <Section tone="sage">
        <SectionHeading eyebrow="How it works" title="Three steps. No jargon." />
        <ol className="grid gap-5 sm:grid-cols-3">
          {steps.map((s) => (
            <li key={s.n} className="rounded-2xl bg-cream p-7">
              <span
                aria-hidden="true"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-marigold font-display text-lg font-semibold text-on-marigold"
              >
                {s.n}
              </span>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                {s.title}
              </h3>
              <p className="mt-2 leading-relaxed text-sage-700">{s.detail}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Social proof — [PLACEHOLDER] until client supplies testimonials */}
      <Section>
        <SectionHeading
          eyebrow="What clients say"
          title="Real relief, in their words"
        />
        <div className="grid gap-5 sm:grid-cols-2">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-2xl bg-cream p-8">
              <blockquote className="font-display text-lg leading-relaxed text-ink">
                “{t.quote}”
              </blockquote>
              <figcaption className="mt-4 text-sm font-semibold text-sage-600">
                {t.name}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      {/* Featured product highlight */}
      <Section tone="cream">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm font-semibold uppercase tracking-wider text-sage-600">
              From our workshop
            </p>
            <h2 className="font-display text-3xl font-semibold text-balance text-ink sm:text-4xl">
              Log inventory by talking.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-sage-700">
              We're building a speech-to-text inventory app for vintage,
              thrift, and resale vendors. Describe an item out loud — get a
              clean, structured inventory record. No more late nights at the
              keyboard.
            </p>
            <Button href="/product" className="mt-7" variant="secondary">
              See the product
            </Button>
          </div>
          <div className="rounded-2xl bg-sage-200 p-8">
            {/* [PLACEHOLDER] Product mockup pending (CONTENT-TODO.md #3) */}
            <div className="rounded-xl bg-cream p-6">
              <p className="text-sm font-semibold text-sage-600">You say:</p>
              <p className="mt-1 font-display text-lg text-ink">
                “Levi's 501s, dark wash, size 32, great condition, fifteen
                dollars”
              </p>
              <p className="mt-5 text-sm font-semibold text-sage-600">
                You get:
              </p>
              <div className="mt-2 grid grid-cols-2 gap-2 text-sm">
                <div className="rounded-lg bg-sage-100 px-3 py-2">
                  <span className="text-sage-600">Brand</span>
                  <p className="font-semibold text-ink">Levi's</p>
                </div>
                <div className="rounded-lg bg-sage-100 px-3 py-2">
                  <span className="text-sage-600">Item</span>
                  <p className="font-semibold text-ink">501 jeans</p>
                </div>
                <div className="rounded-lg bg-sage-100 px-3 py-2">
                  <span className="text-sage-600">Size</span>
                  <p className="font-semibold text-ink">32</p>
                </div>
                <div className="rounded-lg bg-sage-100 px-3 py-2">
                  <span className="text-sage-600">Price</span>
                  <p className="font-semibold text-ink">$15</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
