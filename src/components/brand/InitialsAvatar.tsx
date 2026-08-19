/**
 * A designed initials avatar: copper monogram on warm paper, with the seven-peak mark ghosted
 * behind it. The photo library has no consistent portrait set, and a stock face next to a
 * designed avatar reads as fake immediately — so every person on this site is an avatar and
 * never a photograph (docs/design.md §7.2).
 *
 * Decorative: the engineer's name is always adjacent in real text, so this is aria-hidden.
 */
import type { ReactElement } from "react";
import { cn } from "@/lib/cn";
import { SevenPeaks } from "./Wordmark";

export function InitialsAvatar({
  initials,
  dark = false,
  className,
}: {
  initials: string;
  dark?: boolean;
  className?: string;
}): ReactElement {
  return (
    <span
      aria-hidden
      className={cn(
        "relative grid size-14 shrink-0 place-items-center overflow-hidden rounded-full",
        dark ? "bg-dark-2 text-accent-on-dark" : "bg-surface-2 text-accent",
        className,
      )}
    >
      <SevenPeaks className="absolute -bottom-0.5 left-1/2 w-11 -translate-x-1/2 opacity-15" />
      <span className="relative font-display text-lg font-semibold tracking-tight">{initials}</span>
    </span>
  );
}
