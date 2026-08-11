export const site = {
  name: "Kairon Solutions",
  tagline: "Custom automation for small businesses",
  description:
    "Kairon Solutions finds what is slowing your business down and builds the tool that fixes it. Custom automation for small businesses — no packages, no template.",
  // TODO(client): confirm domain (CONTENT-TODO.md #8)
  url: "https://kaironsolutions.com",
  contactEmail: "kairon.ai.solutions@gmail.com",
  // TODO(client): provide Cal.com/Calendly URL (CONTENT-TODO.md #4).
  // When set (via env or here), BookingCta renders the real embed/link.
  bookingUrl: process.env.NEXT_PUBLIC_BOOKING_URL ?? null,
  founders: ["Matthew Tran", "Justin Nguyen"],
  // TODO(client): confirm socials to publish (CONTENT-TODO.md)
  socials: [] as { label: string; href: string }[],
} as const;

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;
