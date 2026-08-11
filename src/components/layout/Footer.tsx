import Link from "next/link";
import { nav, site } from "@/lib/site";
import { Container } from "@/components/ui/Container";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="relative mt-auto overflow-hidden border-t border-hairline bg-void">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 [background:radial-gradient(40rem_20rem_at_20%_0%,rgba(59,130,246,0.08),transparent_70%)]"
      />
      <Container className="relative py-14">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="sm:col-span-2">
            <Logo />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {site.description}
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-dim">
              Explore
            </h2>
            <ul className="mt-4 space-y-2">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm text-muted transition-colors hover:text-accent-bright"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-dim">
              Get in touch
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-muted">
              <li>
                <a
                  href={`mailto:${site.contactEmail}`}
                  className="transition-colors hover:text-accent-bright"
                >
                  {site.contactEmail}
                </a>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-accent-bright">
                  Book a free discovery call
                </Link>
              </li>
              {/* TODO(client): confirm address/phone to publish (CONTENT-TODO.md #5) */}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-hairline pt-6 text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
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
