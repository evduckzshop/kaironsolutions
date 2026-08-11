import Link from "next/link";

// Text wordmark. The "ai" sitting inside KAIRON is highlighted — uppercased by
// CSS, so it reads as K-AI-RON. This is the intended mark until the client
// supplies a logo (CONTENT-TODO.md #1).
export function Logo() {
  return (
    <Link
      href="/"
      className="group inline-block whitespace-nowrap font-mono text-base font-medium uppercase tracking-[0.16em] text-ink"
      aria-label="Kairon Solutions — home"
    >
      K
      <span className="text-accent-bright transition-[text-shadow] duration-300 [text-shadow:0_0_14px_rgba(96,165,250,0.55)] group-hover:[text-shadow:0_0_20px_rgba(96,165,250,0.9)]">
        ai
      </span>
      ron{" "}
      {/* Same blue as the "ai", but no glow — that is what keeps AI distinct */}
      <span className="text-accent-bright">Solutions</span>
    </Link>
  );
}
