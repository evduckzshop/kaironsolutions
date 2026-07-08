import Link from "next/link";
import type { ReactNode } from "react";

export function Card({
  children,
  className = "",
  href,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) {
  const cls = `block rounded-2xl bg-cream p-6 sm:p-8 ${
    href
      ? "transition-transform duration-150 hover:-translate-y-1 hover:shadow-[0_8px_24px_rgba(36,48,32,0.08)]"
      : ""
  } ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return <div className={cls}>{children}</div>;
}
