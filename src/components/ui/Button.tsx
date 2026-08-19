/**
 * The button is a hard rectangle. No radius, no gradient, no ring — the design's whole
 * confidence comes from square orange and square navy sitting next to each other, and a
 * softened corner reads as a different, cheaper site immediately.
 *
 * Labels are Barlow 600 with a touch of tracking so they hold at 13–15px, and the primary
 * pair almost always carries a trailing arrow (`<ButtonLink trailing={<ArrowRight/>}>`).
 *
 * a11y that survives any restyle: ≥ 44px min height at md/lg, the focus ring inherited from
 * base CSS, disabled keeps contrast, icon-only buttons must pass `aria-label`. The orange is
 * `--color-accent` (5.13:1 under white), never `--color-accent-bright` (3.28:1 — fails).
 */
import { cva, type VariantProps } from "class-variance-authority";
import type { ComponentPropsWithoutRef, ReactElement, ReactNode } from "react";
import { Link } from "react-router-dom";
import { cn } from "@/lib/cn";

export const buttonStyles = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap font-display font-semibold tracking-[0.02em] select-none " +
    "transition-[background-color,color,border-color,transform] duration-200 ease-out-soft " +
    "disabled:pointer-events-none disabled:opacity-50 active:scale-[0.985] active:duration-[120ms] " +
    "[&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        primary: "bg-accent text-accent-ink hover:bg-accent-hover",
        secondary: "bg-dark text-dark-ink hover:bg-dark-2",
        outline: "border border-line-strong bg-transparent text-ink hover:border-accent hover:text-accent",
        ghost: "bg-transparent text-ink hover:text-accent",
        onDark: "bg-bg text-ink hover:bg-accent hover:text-accent-ink",
        outlineOnDark: "border border-dark-line bg-transparent text-dark-ink hover:border-accent-on-dark hover:text-accent-on-dark",
        link: "text-accent underline underline-offset-4 decoration-1 hover:decoration-2 px-0 min-h-0",
      },
      size: {
        sm: "min-h-10 px-5 text-[0.8125rem]",
        md: "min-h-12 px-7 text-sm",
        lg: "min-h-14 px-9 text-[0.9375rem]",
        icon: "size-11 p-0 gap-0",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof buttonStyles>;

type ButtonProps = Variants &
  ComponentPropsWithoutRef<"button"> & {
    leading?: ReactNode;
    trailing?: ReactNode;
  };

export function Button({ variant, size, className, leading, trailing, children, type = "button", ...rest }: ButtonProps): ReactElement {
  return (
    <button type={type} className={cn(buttonStyles({ variant, size }), className)} {...rest}>
      {leading}
      {children}
      {trailing}
    </button>
  );
}

type LinkProps = Variants & {
  to: string;
  className?: string;
  children: ReactNode;
  leading?: ReactNode;
  trailing?: ReactNode;
  /** External or tel:/mailto: links render a plain <a>. */
  external?: boolean;
  "aria-label"?: string;
};

export function ButtonLink({ to, variant, size, className, leading, trailing, children, external, ...rest }: LinkProps): ReactElement {
  const classes = cn(buttonStyles({ variant, size }), className);
  const isSpecial = /^(https?:|tel:|mailto:|#)/.test(to);
  if (external || isSpecial) {
    const newTab = /^https?:/.test(to);
    return (
      <a href={to} className={classes} {...(newTab ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...rest}>
        {leading}
        {children}
        {trailing}
      </a>
    );
  }
  return (
    <Link to={to} className={classes} {...rest}>
      {leading}
      {children}
      {trailing}
    </Link>
  );
}
