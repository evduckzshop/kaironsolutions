import type { ReactNode } from "react";
import { Container } from "./Container";

type Tone = "canvas" | "cream" | "sage" | "dark";

const tones: Record<Tone, string> = {
  canvas: "bg-canvas",
  cream: "bg-cream",
  sage: "bg-sage-200",
  dark: "bg-brand text-cream",
};

export function Section({
  children,
  tone = "canvas",
  className = "",
  id,
}: {
  children: ReactNode;
  tone?: Tone;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={`${tones[tone]} py-16 sm:py-24 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  onDark = false,
  center = false,
}: {
  eyebrow?: string;
  title: string;
  lede?: string;
  onDark?: boolean;
  center?: boolean;
}) {
  return (
    <div className={`max-w-2xl ${center ? "mx-auto text-center" : ""} mb-10 sm:mb-14`}>
      {eyebrow && (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-wider ${
            onDark ? "text-marigold-light" : "text-sage-600"
          }`}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={`font-display text-3xl sm:text-4xl font-semibold text-balance ${
          onDark ? "text-cream" : "text-ink"
        }`}
      >
        {title}
      </h2>
      {lede && (
        <p
          className={`mt-4 text-lg leading-relaxed ${
            onDark ? "text-sage-300" : "text-sage-700"
          }`}
        >
          {lede}
        </p>
      )}
    </div>
  );
}
