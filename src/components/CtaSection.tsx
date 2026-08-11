import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/motion/Reveal";

export function CtaSection({
  title = "Book a free discovery call",
  lede = "Thirty minutes. We look at where your hours go and tell you what is worth automating — and what is not.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <Section tone="glow">
      <Reveal className="mx-auto max-w-2xl text-center">
        <h2 className="display text-3xl text-balance text-ink sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-muted">{lede}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/contact" size="lg">
            Book a free call
          </Button>
          <Button href="/portfolio" size="lg" variant="secondary">
            See our work
          </Button>
        </div>
      </Reveal>
    </Section>
  );
}
