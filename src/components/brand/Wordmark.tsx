/**
 * The mark: seven identical triangular peaks, 2px stroke, round joins, held inside a ring.
 * The seven hills of Sheffield at a glance; a radiator-fin profile up close. It is the only
 * ornament on the site and it would be meaningless on any other trade.
 *
 * The ring is what makes it sit like a badge next to the name rather than floating — the same
 * circle that carries every icon on the site (see `IconCircle`), so the logo belongs to the
 * same family as the service cards and the footer contacts.
 *
 * `WordmarkLight` for white and cream grounds; `WordmarkDark` for the navy field and the
 * footer, where the text orange measures 2.59:1 and drops to `accent-on-dark`.
 */
import type { ReactElement } from "react";
import { cn } from "@/lib/cn";
import { site } from "@/content/site";

const PEAKS = "1,17 3,3 5,17 7,3 9,17 11,3 13,17 15,3 17,17 19,3 21,17 23,3 25,17 27,3 29,17";

export function SevenPeaks({ className }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 30 20" role="img" aria-hidden focusable="false" className={cn("h-5 w-[30px] shrink-0", className)}>
      <polyline points={PEAKS} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
    </svg>
  );
}

/** The mark in its ring, at whatever size the caller sets on the wrapper. */
export function PeakBadge({ className }: { className?: string }): ReactElement {
  return (
    <span
      aria-hidden
      className={cn("grid size-11 shrink-0 place-items-center rounded-pill border-2 border-current", className)}
    >
      <SevenPeaks className="h-[0.9rem] w-[1.4rem]" />
    </span>
  );
}

interface Props {
  className?: string;
  /** Hide the SHEFFIELD · GAS SAFE REGISTERED line (tight spaces only). */
  compact?: boolean;
}

function Mark({ dark, compact, className }: Props & { dark: boolean }): ReactElement {
  return (
    // The name must never wrap: at 390px the licence line is dropped and the type steps
    // down, because a three-line logo in a 64px header reads as a broken build.
    <span className={cn("inline-flex items-center gap-2.5 sm:gap-3", className)}>
      <PeakBadge className={cn("size-9 sm:size-11", dark ? "text-accent-on-dark" : "text-accent-bright")} />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-display text-[1.125rem] font-bold leading-none tracking-[-0.015em] sm:text-[1.375rem]",
            dark ? "text-dark-ink" : "text-ink",
          )}
        >
          {site.name}
        </span>
        {!compact && (
          <span
            className={cn(
              "mt-1.5 hidden font-display text-[0.625rem] font-semibold uppercase leading-none tracking-[0.14em] sm:block",
              dark ? "text-dark-ink-2" : "text-ink-3",
            )}
          >
            Sheffield · Gas Safe registered
          </span>
        )}
      </span>
    </span>
  );
}

export const WordmarkLight = (p: Props): ReactElement => <Mark {...p} dark={false} />;
export const WordmarkDark = (p: Props): ReactElement => <Mark {...p} dark />;
