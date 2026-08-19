/**
 * Mobile-only sticky bar: the phone on the left, the fixed price on the right. It appears once
 * past the hero and never re-animates on the way back up — a bar that slides in and out on
 * every scroll-direction change is the most irritating pattern on the mobile web.
 *
 * Two square blocks, edge to edge, one navy and one orange: the same pair the hero uses, so
 * the bar reads as part of the page rather than an overlay bolted onto it.
 *
 * Present because `site.emergency24h` is true: a boiler that has stopped in February is a
 * phone call, not a form.
 */
import { useEffect, useState, type ReactElement } from "react";
import { motion, useReducedMotion } from "motion/react";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";

export function StickyCallBar(): ReactElement | null {
  const [shown, setShown] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    // Latching: once true it stays true, so the bar never animates twice.
    const onScroll = () => {
      if (window.scrollY > 560) {
        setShown(true);
        window.removeEventListener("scroll", onScroll);
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!shown) return null;

  return (
    <motion.div
      initial={reduce ? false : { y: "100%" }}
      animate={{ y: 0 }}
      transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 bottom-0 z-50 md:hidden"
    >
      <div className="grid grid-cols-2 pb-[env(safe-area-inset-bottom)]">
        <a
          href={telHref(site.phone.e164)}
          className="flex min-h-14 items-center justify-center gap-2.5 bg-dark px-4 font-display text-[0.9375rem] font-semibold text-dark-ink"
        >
          <Phone aria-hidden className="size-4 text-accent-on-dark" />
          {site.phone.display}
        </a>
        <Link
          to="/quote"
          className="flex min-h-14 items-center justify-center gap-2 bg-accent px-4 font-display text-[0.9375rem] font-semibold text-accent-ink"
        >
          Fixed price
          <ArrowRight aria-hidden className="size-4" />
        </Link>
      </div>
      <p className="sr-only">24-hour breakdown line. Fixed installation prices online in two minutes.</p>
    </motion.div>
  );
}
