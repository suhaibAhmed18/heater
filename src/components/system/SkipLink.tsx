import type { ReactElement } from "react";

/** First focusable element on every page. Visible only when focused. */
export function SkipLink(): ReactElement {
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-accent focus:px-4 focus:py-3 focus:font-medium focus:text-accent-ink"
    >
      Skip to main content
    </a>
  );
}
