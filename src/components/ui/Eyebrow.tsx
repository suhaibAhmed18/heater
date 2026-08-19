/**
 * The section label: a short orange rule, then the subject in letterspaced caps.
 *
 * It is the single most repeated device in the design — every band opens with one, and the
 * rule is what stops a run of caps reading as a subheading. Always the same word as the
 * band's `GhostWord`, so the watermark can stay aria-hidden.
 */
import type { ReactElement, ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Eyebrow({
  children,
  onDark = false,
  align = "start",
  className,
}: {
  children: ReactNode;
  onDark?: boolean;
  align?: "start" | "center";
  className?: string;
}): ReactElement {
  return (
    <p
      className={cn(
        "flex items-center gap-4",
        align === "center" && "justify-center",
        className,
      )}
    >
      <span
        aria-hidden
        className={cn("h-px w-8 shrink-0", onDark ? "bg-accent-on-dark" : "bg-accent-bright")}
      />
      <span
        className={cn(
          "font-display text-eyebrow font-semibold uppercase",
          onDark ? "text-accent-on-dark" : "text-accent",
        )}
      >
        {children}
      </span>
    </p>
  );
}
