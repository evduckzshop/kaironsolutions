import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "onDark";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-colors duration-150";

const variants: Record<Variant, string> = {
  primary:
    "bg-marigold text-on-marigold hover:bg-marigold-dark active:bg-marigold-dark",
  secondary:
    "border border-sage-400 text-brand hover:bg-cream hover:border-sage-500",
  ghost: "text-brand hover:bg-sage-100",
  onDark:
    "border border-sage-500 text-cream hover:bg-brand-dark hover:border-sage-400",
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
