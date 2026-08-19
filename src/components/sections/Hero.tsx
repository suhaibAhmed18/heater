/**
 * The hero: one full-bleed photograph, a navy scrim raked left-to-right, and the promise set
 * as large as the page can carry it. Two square buttons, orange then outline — the pair that
 * repeats on every band below.
 *
 * The scrim is not decoration. White on `--color-dark` at 95% opacity measures 13.7:1 over the
 * darkest part of the plate and never drops below the 4.5:1 floor anywhere type sits, which is
 * what makes text-over-photography safe here. The gradient stops before the right third so the
 * boiler in the plate stays visible.
 *
 * Nothing is wrapped in <Reveal>: this is the LCP block and it must paint immediately.
 */
import type { ReactElement } from "react";
import { ArrowRight, Check } from "lucide-react";
import { PROMISES } from "@/content/proof";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Container } from "@/components/ui/Container";

export function Hero(): ReactElement {
  return (
    <section className="relative isolate overflow-hidden bg-dark" aria-labelledby="hero-title">
      <img
        src="/images/radiator-05.webp"
        alt=""
        width={1600}
        height={1068}
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover object-[74%_58%]"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-r from-dark/95 from-45% via-dark/62 via-70% to-dark/5"
      />

      <Container className="on-dark relative py-20 sm:py-28 lg:py-40">
        <div className="max-w-3xl">
          <Eyebrow onDark>New boiler · Sheffield &amp; the Peak fringe</Eyebrow>
          <h1 id="hero-title" className="mt-6 text-display text-dark-ink">
            Certified house heating solutions
          </h1>
          <p className="mt-7 max-w-xl text-lead text-dark-ink-2">
            Answer six questions about your house and see three fitted prices inc. VAT — no survey
            visit, no salesman on your sofa. The number you accept is the number on the invoice.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/quote" size="lg" trailing={<ArrowRight aria-hidden />}>
              Get my fixed price
            </ButtonLink>
            <ButtonLink to="/services" size="lg" variant="outlineOnDark" trailing={<ArrowRight aria-hidden />}>
              Every price, written down
            </ButtonLink>
          </div>

          <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3">
            {PROMISES.map((p) => (
              <li key={p} className="flex items-center gap-2.5 text-sm font-medium text-dark-ink">
                <Check aria-hidden className="size-4 shrink-0 text-accent-on-dark" />
                {p}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      {/* The tile strip below overlaps this edge; the spacer stops it covering the promise list. */}
      <div aria-hidden className="h-16 lg:h-24" />
    </section>
  );
}
