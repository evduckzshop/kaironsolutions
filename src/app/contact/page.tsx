import type { Metadata } from "next";
import { Section, SectionHeading } from "@/components/ui/Section";
import { ContactForm } from "@/components/ContactForm";
import { BookingCta } from "@/components/BookingCta";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Book a free discovery call or send Kairon Solutions a message. Tell us what's eating your time — we'll tell you honestly what's worth automating.",
};

export default function ContactPage() {
  return (
    <Section className="pt-20">
      <SectionHeading
        eyebrow="Contact"
        title="Let's find your hours"
        lede="Two ways to start — book a call directly, or tell us what's eating your time and we'll get back within one business day."
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 font-display text-2xl font-semibold text-ink">
            Send us a message
          </h2>
          <ContactForm />
          <p className="mt-6 text-sm text-sage-600">
            Prefer email? Reach us at{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-semibold text-brand hover:underline"
            >
              {site.contactEmail}
            </a>
          </p>
        </div>
        <div>
          <h2 className="mb-6 font-display text-2xl font-semibold text-ink">
            Book a free discovery call
          </h2>
          <BookingCta />
        </div>
      </div>
    </Section>
  );
}
