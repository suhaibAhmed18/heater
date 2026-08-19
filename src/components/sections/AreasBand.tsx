/**
 * Where the vans go. Twelve towns as square tiles rather than a map: a map tile is a third-party
 * script, a layout shift and a cookie banner, and it answers a question nobody asked. The list
 * answers the only one they did — "do you come out to me".
 */
import type { ReactElement } from "react";
import { ArrowRight, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/system/Reveal";

export function AreasBand(): ReactElement {
  return (
    <Section
      tone="surface-2"
      space="lg"
      eyebrow="Where we work"
      title={
        <>
          Sheffield, and <span className="text-accent-bright">about forty minutes</span> around it
        </>
      }
      lead="If your postcode is in the list the price you see is the price you pay — there is no travel line on any of our invoices."
      headerAside={
        <ButtonLink to="/service-areas" size="md" variant="outline" trailing={<ArrowRight aria-hidden />}>
          Check my postcode
        </ButtonLink>
      }
    >
      <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-4">
        {site.serviceAreas.map((area, i) => (
          <Reveal as="li" key={area} delay={Math.min(i, 8) * 0.03} className="bg-surface-2">
            <Link
              to="/service-areas"
              className="group flex min-h-16 items-center gap-3 bg-bg px-6 py-4 transition-colors hover:bg-surface-2"
            >
              <MapPin aria-hidden className="size-4 shrink-0 text-accent-bright" strokeWidth={2} />
              <span className="font-display text-base font-semibold text-ink group-hover:text-accent">{area}</span>
            </Link>
          </Reveal>
        ))}
      </ul>
    </Section>
  );
}
