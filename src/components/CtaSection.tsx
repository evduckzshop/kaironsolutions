import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";

export function CtaSection({
  title = "Ready to get your time back?",
  lede = "Book a free 30-minute discovery call. We'll look at where your hours go and tell you honestly what's worth automating — and what isn't.",
}: {
  title?: string;
  lede?: string;
}) {
  return (
    <Section tone="dark">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-display text-3xl font-semibold text-balance text-cream sm:text-4xl">
          {title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed text-sage-300">{lede}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Button href="/contact" size="lg">
            Book a free call
          </Button>
          <Button href="/work" size="lg" variant="onDark">
            See our work
          </Button>
        </div>
      </div>
    </Section>
  );
}
