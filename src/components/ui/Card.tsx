import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Static depth panel. For cards that should tilt toward the cursor, use
 * TiltCard instead.
 */
export function Card({
  children,
  className = "",
  href,
}: {
  children: ReactNode;
  className?: string;
  href?: string;
}) {
  const cls = `panel block rounded-2xl p-6 sm:p-8 ${href ? "panel-hover" : ""} ${className}`;

  if (href) {
    return (
      <Link href={href} className={cls}>
        {children}
      </Link>
    );
  }
  return <div className={cls}>{children}</div>;
}
