import type { ReactNode } from "react";
import { Container } from "./Container";
import { Reveal } from "@/components/motion/Reveal";

type Tone = "canvas" | "surface" | "void" | "glow";

const tones: Record<Tone, string> = {
  canvas: "bg-canvas",
  // A hair lighter than the canvas — enough separation to read as a new band
  surface: "bg-surface/60 border-y border-hairline",
  void: "bg-void",
  // Feature band: deep base with a blue wash behind it
  glow: "bg-void relative overflow-hidden",
};

export function Section({
  children,
  tone = "canvas",
  className = "",
  id,
  /** Draws the technical grid layer behind the content. */
  grid = false,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
  grid?: boolean;
}) {
  return (
    <section
      id={id}
      className={`relative py-16 sm:py-24 ${tones[tone]} ${className}`}
    >
      {grid && <div aria-hidden="true" className="grid-bg" />}
      {tone === "glow" && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 [background:radial-gradient(45rem_25rem_at_50%_120%,rgba(59,130,246,0.16),transparent_70%),radial-gradient(30rem_20rem_at_15%_-10%,rgba(96,165,250,0.1),transparent_70%)]"
        />
      )}
      <Container className="relative">{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  center?: boolean;
}) {
  return (
    <Reveal
      className={`max-w-2xl ${center ? "mx-auto text-center" : ""} mb-10 sm:mb-14`}
    >
      {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
      <h2 className="display text-3xl text-balance text-ink sm:text-4xl">
        {title}
      </h2>
      {lede && (
        <p className="mt-4 text-lg leading-relaxed text-muted">{lede}</p>
      )}
    </Reveal>
  );
}
