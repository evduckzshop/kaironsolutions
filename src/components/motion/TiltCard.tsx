"use client";

import Link from "next/link";
import { useRef, type PointerEvent, type ReactNode } from "react";

const MAX_TILT = 6; // degrees — past ~8 it starts to feel like a novelty

/**
 * A panel that tilts toward the cursor and carries a highlight that follows it.
 * Pure CSS transforms, no 3D library. Disabled for coarse pointers (touch) and
 * for anyone who has asked for reduced motion.
 */
export function TiltCard({
  children,
  href,
  className = "",
}: {
  children: ReactNode;
  href?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  function handleMove(e: PointerEvent<HTMLElement>) {
    const el = ref.current;
    if (!el) return;
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    // -0.5 … 0.5 from the centre of the card
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    el.style.transform = `perspective(900px) rotateX(${-py * MAX_TILT}deg) rotateY(${
      px * MAX_TILT
    }deg) translateY(-4px)`;
    el.style.setProperty("--spot-x", `${(px + 0.5) * 100}%`);
    el.style.setProperty("--spot-y", `${(py + 0.5) * 100}%`);
  }

  function handleLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "";
  }

  const inner = (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className={`panel panel-hover relative isolate h-full overflow-hidden rounded-2xl p-6 sm:p-8 ${className}`}
    >
      {/* Cursor-tracking highlight */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 [background:radial-gradient(18rem_18rem_at_var(--spot-x,50%)_var(--spot-y,50%),rgba(143,190,122,0.13),transparent_70%)] group-hover:opacity-100"
      />
      {children}
    </div>
  );

  if (href) {
    return (
      <Link href={href} className="group block [transform-style:preserve-3d]">
        {inner}
      </Link>
    );
  }
  return <div className="group [transform-style:preserve-3d]">{inner}</div>;
}
