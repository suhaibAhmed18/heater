/**
 * Image left, argument right, with a navy "since" badge hung off the top-left corner of the
 * photograph and a white call card hung off the bottom-right. The two overhangs are what give
 * the band depth without a single shadow on the image itself.
 *
 * The right column is the site's whole pitch in four ticks, and it ends on the two things a
 * person actually does next: ring someone, or read the price list.
 */
import type { ReactElement } from "react";
import { ArrowRight, Check, Download, Phone } from "lucide-react";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/system/Reveal";

const POINTS = [
  "Gas Safe registered engineers, ID card on the doorstep",
  "Up to 12 years' manufacturer parts and labour guarantee",
  "The price on the screen is the price on the invoice",
  "Most installs finished inside a single working day",
];

export function AboutSplit(): ReactElement {
  const years = new Date().getFullYear() - site.foundingYear;

  return (
    <section className="py-20 sm:py-28" aria-labelledby="about-title">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <img
              src="/images/engineer-01.webp"
              alt="A gloved engineer replacing the circulating pump on a domestic boiler"
              width={1200}
              height={900}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3.4] w-full object-cover"
            />

            <p className="absolute -left-2 -top-6 bg-dark px-7 py-5 text-center sm:-left-6 sm:-top-8">
              <span className="block font-display text-[2rem] font-bold leading-none text-accent-on-dark">
                {years} years
              </span>
              <span className="mt-1.5 block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-dark-ink-2">
                fitting heating in Sheffield
              </span>
            </p>

            <a
              href={telHref(site.phone.e164)}
              className="group absolute -bottom-8 right-0 flex items-center gap-4 bg-bg px-6 py-5 shadow-float sm:-right-6"
            >
              <span
                aria-hidden
                className="grid size-12 shrink-0 place-items-center rounded-pill bg-accent-bright text-accent-ink transition-colors group-hover:bg-accent"
              >
                <Phone className="size-5" strokeWidth={1.5} />
              </span>
              <span className="text-start leading-tight">
                <span className="block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-ink-3">
                  Talk to an engineer
                </span>
                <span className="mt-1 block font-display text-lg font-bold text-ink group-hover:text-accent">
                  {site.phone.display}
                </span>
              </span>
            </a>
          </Reveal>

          <Reveal delay={0.08} className="lg:pt-6">
            <Eyebrow>About us</Eyebrow>
            <h2 id="about-title" className="mt-6 text-h2">
              We price your boiler{" "}
              <span className="text-accent-bright">before we ever knock on your door</span>
            </h2>
            <p className="mt-6 text-lead">
              Four engineers, one workshop on Abbeydale Road, and a price list we publish rather
              than negotiate. The six questions cover the things that genuinely change a boiler
              price — heat loss, bathrooms, what is coming out and whether it moves — so a survey
              visit has nothing left to find.
            </p>

            <ul className="mt-8 space-y-4">
              {POINTS.map((p) => (
                <li key={p} className="flex items-start gap-3.5">
                  <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent-bright" strokeWidth={3} />
                  <span className="font-display text-[0.9375rem] font-semibold text-ink">{p}</span>
                </li>
              ))}
            </ul>

            <div className="mt-10 flex flex-wrap gap-4">
              <ButtonLink to="/quote" size="lg" trailing={<ArrowRight aria-hidden />}>
                Get my fixed price
              </ButtonLink>
              <ButtonLink to="/services" size="lg" variant="outline" trailing={<Download aria-hidden />}>
                See the price list
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
