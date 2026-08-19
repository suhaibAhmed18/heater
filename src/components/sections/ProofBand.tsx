/**
 * The navy band, and the one white card that straddles its bottom edge. The band exists to
 * break a long run of white at exactly the point a visitor starts asking who these people are;
 * the stats card exists so the answer is four numbers rather than four adjectives.
 *
 * The card overlaps by half its height, which means the band's own bottom padding has to leave
 * room for it — hence `pb-40` here and `pt-0` on whatever follows.
 */
import type { ReactElement } from "react";
import { ArrowRight, Flame, Home, Star, Users } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { RATING } from "@/content/proof";
import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { GhostWord } from "@/components/ui/GhostWord";
import { Reveal } from "@/components/system/Reveal";

const STATS: { icon: LucideIcon; figure: string; label: string }[] = [
  { icon: Flame, figure: "1,480", label: "Boilers fitted since 2011" },
  { icon: Star, figure: `${RATING.value}`, label: `From ${RATING.count} Sheffield reviews` },
  { icon: Home, figure: "12", label: "Towns and villages covered" },
  { icon: Users, figure: "4", label: "Gas Safe engineers, all named" },
];

export function ProofBand(): ReactElement {
  return (
    <>
      <section className="on-dark relative isolate overflow-hidden bg-dark pb-40 pt-20 sm:pt-28" aria-labelledby="proof-title">
        <Container className="relative">
          <span aria-hidden className="pointer-events-none absolute inset-x-0 top-8 overflow-hidden lg:top-0">
            <GhostWord onDark className="static">
              Sheffield
            </GhostWord>
          </span>

          <div className="relative grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <Eyebrow onDark>Modern equipment</Eyebrow>
              <h2 id="proof-title" className="mt-6 text-h2 text-dark-ink">
                Sized today for the{" "}
                <span className="text-accent-on-dark">heat pump you fit later</span>
              </h2>
              <p className="mt-6 max-w-xl text-lead text-dark-ink-2">
                Every boiler we quote is sized against the fabric of the building, not the one that
                came out. Where the radiators and pipework would already run a heat pump at 45°C we
                say so in writing, free, and where they would not we tell you exactly what is missing.
              </p>
              <ButtonLink
                to="/services/heat-pump-ready"
                size="lg"
                className="mt-10"
                trailing={<ArrowRight aria-hidden />}
              >
                Read the report we write
              </ButtonLink>
            </div>

            <Reveal delay={0.08}>
              <img
                src="/images/heatpump-02.webp"
                alt="An air-source heat pump standing against the white render of a British house"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3] w-full object-cover"
              />
            </Reveal>
          </div>
        </Container>
      </section>

      <div className="relative z-10 -mt-28">
        <Container>
          <ul className="grid divide-line bg-bg shadow-float sm:grid-cols-2 lg:grid-cols-4 lg:divide-x">
            {STATS.map((s) => (
              <li key={s.label} className="flex items-center gap-5 px-8 py-10">
                <s.icon aria-hidden className="size-10 shrink-0 text-accent-bright" strokeWidth={1.25} />
                <span>
                  <span className="block font-display text-[2.25rem] font-bold leading-none text-accent-bright">
                    {s.figure}
                  </span>
                  <span className="mt-2 block font-display text-sm font-semibold leading-snug text-ink">
                    {s.label}
                  </span>
                </span>
              </li>
            ))}
          </ul>
          <p className="sr-only">
            {site.name} has been fitting heating in Sheffield since {site.foundingYear}.
          </p>
        </Container>
      </div>
    </>
  );
}
