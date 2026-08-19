/**
 * The watermark word: the band's subject set enormous in outline, centred behind the heading.
 *
 * Purely decorative — the same word is always readable in the `Eyebrow` immediately below it,
 * so this is aria-hidden and clipped out of the layout. It is what gives a plain white band
 * scale without adding a second colour or a photograph.
 */
import type { ReactElement } from "react";
import { cn } from "@/lib/cn";

export function GhostWord({
  children,
  onDark = false,
  className,
}: {
  children: string;
  onDark?: boolean;
  className?: string;
}): ReactElement {
  return (
    <span
      aria-hidden
      className={cn(
        "ghost-word absolute inset-x-0 -top-2 block whitespace-nowrap text-center",
        onDark && "ghost-word-dark",
        className,
      )}
    >
      {children}
    </span>
  );
}
