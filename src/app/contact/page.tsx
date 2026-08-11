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
        title="Get in touch"
        lede="Book a call directly, or tell us what is eating your time and we will reply within one business day."
      />
      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <h2 className="mb-6 display text-2xl text-ink">
            Send us a message
          </h2>
          <ContactForm />
          <p className="mt-6 text-sm text-dim">
            Prefer email? Reach us at{" "}
            <a
              href={`mailto:${site.contactEmail}`}
              className="font-semibold text-accent-bright hover:underline"
            >
              {site.contactEmail}
            </a>
          </p>
        </div>
        <div>
          <h2 className="mb-6 display text-2xl text-ink">
            Book a free discovery call
          </h2>
          <BookingCta />
        </div>
      </div>
    </Section>
  );
}
