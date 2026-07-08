export const site = {
  name: "Kairon Solutions",
  tagline: "AI automations that give small businesses their time back",
  description:
    "Kairon Solutions builds practical AI workflow automations for small businesses — eliminating repetitive tasks so owners can focus on the work that grows their business.",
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
  { label: "Work", href: "/work" },
  { label: "Product", href: "/product" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
] as const;
