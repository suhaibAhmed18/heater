import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

/**
 * Restores the "new page starts at the top" expectation for client-side navigation,
 * respects in-page anchors, and moves focus to <main> so screen-reader users hear the
 * new page rather than staying on the link they clicked.
 *
 * The focus move is skipped on the FIRST render. On a cold page load the browser already
 * puts the sequential-focus starting point at the top of the document; stealing it for
 * <main> means a keyboard user's first Tab lands inside the hero and they have to
 * Shift+Tab backwards to reach the skip link and the primary navigation.
 */
export function ScrollToTop(): null {
  const { pathname, hash } = useLocation();
  const firstRender = useRef(true);

  useEffect(() => {
    const isFirst = firstRender.current;
    firstRender.current = false;

    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, left: 0, behavior: "instant" as ScrollBehavior });
    if (isFirst) return;

    const main = document.getElementById("main");
    if (main) {
      main.setAttribute("tabindex", "-1");
      main.focus({ preventScroll: true });
    }
  }, [pathname, hash]);
  return null;
}
