import type { ComponentPropsWithoutRef, ReactElement } from "react";
import { cn } from "@/lib/cn";

type Props = ComponentPropsWithoutRef<"div"> & { size?: "sm" | "md" | "lg" | "xl" | "full" };

const SIZES = {
  sm: "max-w-[46rem]",
  md: "max-w-[60rem]",
  lg: "max-w-[1240px]",
  xl: "max-w-[1440px]",
  full: "max-w-none",
};

/** Horizontal page gutter + max width. Sites tune the widths, not the gutters. */
export function Container({ size = "lg", className, ...rest }: Props): ReactElement {
  return <div className={cn("mx-auto w-full px-6 sm:px-8 lg:px-12", SIZES[size], className)} {...rest} />;
}
