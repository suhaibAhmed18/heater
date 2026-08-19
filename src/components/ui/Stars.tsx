/**
 * A rating row. The glyphs are aria-hidden decoration; the rating is always announced as real
 * text ("4.9 out of 5"), so a screen reader never has to count stars and the gold never has to
 * carry meaning on its own.
 */
import { Star } from "lucide-react";
import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

export function Stars({
  value,
  size = "md",
  label,
  className,
}: {
  /** 0–5, halves are rounded down for the fill count. */
  value: number;
  size?: "sm" | "md";
  /** Visible text after the glyphs. Omit and a screen-reader-only equivalent is rendered. */
  label?: string;
  className?: string;
}): ReactElement {
  const filled = Math.floor(value);
  const px = size === "sm" ? "size-3.5" : "size-4";
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span aria-hidden className="inline-flex gap-0.5">
        {Array.from({ length: 5 }, (_, i) => (
          <Star
            key={i}
            className={cn(px, i < filled ? "fill-star text-star" : "text-line-strong")}
            strokeWidth={1.5}
          />
        ))}
      </span>
      {label ? (
        <span className="text-sm font-medium text-ink-2">{label}</span>
      ) : (
        <span className="sr-only">{value} out of 5</span>
      )}
    </span>
  );
}
