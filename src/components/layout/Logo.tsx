import Link from "next/link";

// Text wordmark — mono, uppercase, letterspaced. This is the intended mark
// until the client supplies a logo (CONTENT-TODO.md #1).
export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-flex items-center gap-2.5 font-mono text-base font-medium uppercase tracking-[0.16em] text-ink"
      aria-label="Kairon Solutions — home"
    >
      <span
        aria-hidden="true"
        className="relative inline-block h-2.5 w-2.5 rounded-sm bg-accent shadow-[0_0_12px_rgba(96,165,250,0.7)] transition-transform duration-300 group-hover:rotate-45"
      />
      Kairon<span className="text-accent-bright"> Solutions</span>
    </Link>
  );
}
