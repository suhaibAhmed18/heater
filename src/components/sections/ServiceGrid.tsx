/**
 * The services band: the heading holds the left column and the cards fill the right two thirds,
 * so the grid starts halfway down the band instead of under a centred title. Six white cards on
 * cream, hairline-ruled, each opening with the orange disc.
 *
 * Used on Home (heading in the left column) and on /services (`layout="full"`, six across the
 * full width under the page's own heading).
 */
import type { ReactElement } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Flame,
  Gauge,
  Radio,
  ShieldCheck,
  Thermometer,
  Wrench,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconCircle } from "@/components/ui/IconCircle";
import { Reveal } from "@/components/system/Reveal";
import { cn } from "@/lib/cn";

interface Card {
  icon: LucideIcon;
  title: string;
  body: string;
  to: string;
}

export const SERVICE_CARDS: Card[] = [
  {
    icon: Flame,
    title: "New boilers",
    body: "Combi and system boilers supplied and fitted from £1,825, inc. VAT and the certificate.",
    to: "/services/new-boiler",
  },
  {
    icon: Wrench,
    title: "Service & repair",
    body: "£85 annual service, £65 diagnostic call-out, and a breakdown line that answers at 3am.",
    to: "/services/boiler-service-repair",
  },
  {
    icon: Thermometer,
    title: "Central heating",
    body: "Radiators, power flushing and full system upgrades, balanced and written down.",
    to: "/services/central-heating",
  },
  {
    icon: Gauge,
    title: "Heat-pump ready",
    body: "Sized so the radiators and pipework already suit a heat pump when you are ready.",
    to: "/services/heat-pump-ready",
  },
  {
    icon: Radio,
    title: "Smart controls",
    body: "Hive, Nest or tado° supplied, fitted and set up on your phone before we leave.",
    to: "/services/central-heating",
  },
  {
    icon: ShieldCheck,
    title: "Landlord CP12",
    body: "£75 for the certificate, £95 with the annual service on the same appointment.",
    to: "/services/boiler-service-repair",
  },
];

export function ServiceGrid({ layout = "split" }: { layout?: "split" | "full" }): ReactElement {
  const cards = (
    <ul className={cn("grid gap-px bg-line", layout === "split" ? "sm:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-3")}>
      {SERVICE_CARDS.map((c, i) => (
        <Reveal as="li" key={c.title} delay={i * 0.05} className="flex bg-bg">
          <Link
            to={c.to}
            className="group flex w-full flex-col items-center gap-5 px-7 py-11 text-center transition-colors duration-200 hover:bg-surface"
          >
            <IconCircle icon={c.icon} className="transition-transform duration-300 ease-out-soft group-hover:scale-105" />
            <h3 className="text-h3 group-hover:text-accent">{c.title}</h3>
            <p className="text-sm leading-relaxed text-ink-2">{c.body}</p>
            <span className="mt-auto inline-flex items-center gap-2 pt-2 font-display text-[0.8125rem] font-semibold tracking-[0.02em] text-accent">
              Read more
              <ArrowRight
                aria-hidden
                className="size-3.5 transition-transform duration-200 ease-out-soft group-hover:translate-x-1"
              />
            </span>
          </Link>
        </Reveal>
      ))}
    </ul>
  );

  if (layout === "full") return cards;

  return (
    <section className="blueprint relative overflow-hidden bg-surface-2 py-20 sm:py-28" aria-labelledby="services-title">
      <Container className="relative">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <div className="lg:pt-4">
            <Eyebrow>Our services</Eyebrow>
            <h2 id="services-title" className="mt-6 text-h2">
              We do <span className="text-accent-bright">the whole system</span>, not just the box
            </h2>
            <p className="mt-6 text-lead">
              One firm for the boiler, the radiators, the controls and the annual service after it —
              so there is nobody left to blame when something needs looking at.
            </p>
            <ButtonLink to="/services" size="md" className="mt-8" trailing={<ArrowRight aria-hidden />}>
              Every price, written down
            </ButtonLink>
          </div>
          {cards}
        </div>
      </Container>
    </section>
  );
}
