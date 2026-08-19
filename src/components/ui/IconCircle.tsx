/**
 * The orange disc: a lucide glyph, stroked white, centred in a solid `accent-bright` circle.
 *
 * The design's only illustrative element. It appears on service cards, the stats row, the
 * numbered steps and the footer contact block, and it is always the same shape — a circle,
 * never a rounded square — so six of them in a grid read as one family.
 *
 * White-on-`accent-bright` measures 3.61:1, which clears the 3:1 floor for non-text graphics.
 * The glyph is decorative: a real heading or label always sits next to it.
 */
import type { LucideIcon } from "lucide-react";
import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

const SIZES = {
  sm: "size-12 [&>svg]:size-5",
  md: "size-16 [&>svg]:size-7",
  lg: "size-20 [&>svg]:size-9",
};

export function IconCircle({
  icon: Icon,
  size = "md",
  variant = "solid",
  className,
}: {
  icon: LucideIcon;
  size?: keyof typeof SIZES;
  /** `solid` = white glyph on orange. `outline` = orange glyph on a hairline ring. */
  variant?: "solid" | "outline";
  className?: string;
}): ReactElement {
  return (
    <span
      aria-hidden
      className={cn(
        "grid shrink-0 place-items-center rounded-pill",
        SIZES[size],
        variant === "solid"
          ? "bg-accent-bright text-accent-ink"
          : "border border-line text-accent-bright",
        className,
      )}
    >
      <Icon strokeWidth={1.5} />
    </span>
  );
}
