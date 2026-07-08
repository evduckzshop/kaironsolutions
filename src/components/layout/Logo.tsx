import Link from "next/link";

// [PLACEHOLDER] Text wordmark until the client supplies a logo (CONTENT-TODO.md #1).
export function Logo({ onDark = false }: { onDark?: boolean }) {
  return (
    <Link
      href="/"
      className={`font-display text-xl font-semibold tracking-tight ${
        onDark ? "text-cream" : "text-ink"
      }`}
      aria-label="Kairon Solutions — home"
    >
      Kairon
      <span className={onDark ? "text-marigold-light" : "text-brand"}>
        {" "}
        Solutions
      </span>
    </Link>
  );
}
