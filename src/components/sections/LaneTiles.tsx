/**
 * Three tiles in cream, orange and navy, lifted so they straddle the bottom edge of the hero.
 * The overlap is the design's signature move — it is what stops the hero reading as a banner
 * and the page below it as a separate document.
 *
 * They are the three reasons a person is on a heating site at all, and each one is a whole
 * link, so the target is the tile rather than a word inside it.
 *
 * The orange tile uses `--color-accent` (5.13:1 under white), never `--color-accent-bright`
 * (3.28:1) — a tile carrying 14px body copy has to clear 4.5:1.
 */
import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Flame, ShieldCheck, Wrench } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { cn } from "@/lib/cn";

interface Lane {
  icon: LucideIcon;
  title: string;
  body: string;
  to: string;
  tone: "cream" | "orange" | "navy";
}

const LANES: Lane[] = [
  {
    icon: Flame,
    title: "A new boiler",
    body: "Six questions, three fitted prices, an install day you pick yourself.",
    to: "/quote",
    tone: "cream",
  },
  {
    icon: Wrench,
    title: "No heat, right now",
    body: "A 24-hour breakdown line and a £65 diagnostic that comes off the repair.",
    to: "/services/boiler-service-repair",
    tone: "orange",
  },
  {
    icon: ShieldCheck,
    title: "A service or a CP12",
    body: "£85 for the annual service, £95 with a landlord certificate on the same visit.",
    to: "/services/boiler-service-repair",
    tone: "navy",
  },
];

const TONES: Record<Lane["tone"], string> = {
  cream: "bg-surface-2 text-ink-2 [&_h2]:text-ink [&_svg]:text-accent-bright hover:bg-surface-3",
  orange: "bg-accent text-accent-ink [&_h2]:text-accent-ink [&_svg]:text-accent-ink hover:bg-accent-hover",
  navy: "on-dark bg-dark text-dark-ink-2 [&_h2]:text-dark-ink [&_svg]:text-accent-on-dark hover:bg-dark-2",
};

export function LaneTiles(): ReactElement {
  return (
    <div className="relative z-10 -mt-16 lg:-mt-24">
      <Container>
        {/* `flex` on each <li> rather than display:contents — the latter drops list
            semantics in Safari, and this strip is the page's first navigation. */}
        <ul className="grid shadow-float sm:grid-cols-3">
          {LANES.map((lane) => (
            <li key={lane.title} className="flex">
              <Link
                to={lane.to}
                className={cn(
                  "group flex w-full flex-col gap-4 p-8 transition-colors duration-200 lg:p-10",
                  TONES[lane.tone],
                )}
              >
                <lane.icon aria-hidden className="size-9" strokeWidth={1.25} />
                <h2 className="text-h3 font-semibold">{lane.title}</h2>
                <p className="text-sm leading-relaxed">{lane.body}</p>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 font-display text-[0.8125rem] font-semibold tracking-[0.02em]">
                  Read more
                  <ArrowRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-200 ease-out-soft group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </div>
  );
}
