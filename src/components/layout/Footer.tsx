import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-cream">
      <Container className="py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Logo onDark />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-sage-300">
              {site.tagline}. Practical automation for small businesses — no
              hype, no jargon.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-sage-400">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-sage-300 hover:text-cream"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-sage-400">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-sage-300">
              <li>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="hover:text-cream"
                >
                  {site.contactEmail}
                </a>
              </li>
              <li>
                <Link href="/contact" className="hover:text-cream">
                  Book a free discovery call
                </Link>
              </li>
              {/* TODO(client): confirm address/phone to publish (CONTENT-TODO.md #5) */}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-brand pt-6 text-xs text-sage-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved.
          </p>
          <p>
            Founded by {site.founders[0]} and {site.founders[1]}.
          </p>
        </div>
      </Container>
    </footer>
  );
}
