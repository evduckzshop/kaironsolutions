import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 active:translate-y-px";

const variants: Record<Variant, string> = {
  // Gradient CTA that lifts and throws light on hover (.grad-cta in globals.css)
  primary: "grad-cta text-on-accent hover:-translate-y-0.5",
  secondary:
    "border border-hairline-bright bg-surface/60 text-ink backdrop-blur hover:border-accent hover:bg-surface-2 hover:-translate-y-0.5",
  ghost: "text-muted hover:bg-surface-2 hover:text-ink",
};

const sizes: Record<Size, string> = {
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

type CommonProps = {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
};

type ButtonAsLink = CommonProps & { href: string } & Omit<
    ComponentPropsWithoutRef<typeof Link>,
    "href" | "className" | "children"
  >;

type ButtonAsButton = CommonProps & { href?: undefined } & Omit<
    ComponentPropsWithoutRef<"button">,
    "className" | "children"
  >;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    variant = "primary",
    size = "md",
    className = "",
    children,
    ...rest
  } = props;
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`;

  if ("href" in rest && typeof rest.href === "string") {
    return (
      <Link {...(rest as Omit<ButtonAsLink, keyof CommonProps>)} className={cls}>
        {children}
      </Link>
    );
  }
  return (
    <button {...(rest as Omit<ButtonAsButton, keyof CommonProps>)} className={cls}>
      {children}
    </button>
  );
}
