/**
 * The full-bleed interruption: one photograph, a navy wash over all of it, and a single
 * sentence set at hero scale in the middle. No card, no container edge — the band is the
 * page's one moment of pure volume.
 *
 * The wash is flat rather than a gradient because the type is centred, so every part of the
 * plate has to clear 4.5:1 rather than just the left third.
 */
import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function CtaBanner({
  image = "/images/radiator-03.webp",
  alt = "A white column radiator under a tall window in a bright Sheffield sitting room",
  title,
  highlight,
  children,
}: {
  image?: string;
  alt?: string;
  title: string;
  /** The phrase that turns orange. Rendered after `title`. */
  highlight: string;
  children?: React.ReactNode;
}): ReactElement {
  return (
    <section className="relative isolate overflow-hidden bg-dark" aria-labelledby="cta-banner-title">
      <img
        src={image}
        alt=""
        width={1600}
        height={1067}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-20 size-full object-cover"
      />
      <div aria-hidden className="absolute inset-0 -z-10 bg-dark/88" />
      <p className="sr-only">{alt}</p>

      <Container className="on-dark py-24 text-center sm:py-32">
        <h2 id="cta-banner-title" className="mx-auto max-w-4xl text-h1 text-dark-ink">
          {title} <span className="text-accent-on-dark">{highlight}</span>
        </h2>
        {children && <p className="mx-auto mt-6 max-w-2xl text-lead text-dark-ink-2">{children}</p>}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <ButtonLink to="/quote" size="lg" trailing={<ArrowRight aria-hidden />}>
            Get my fixed price
          </ButtonLink>
          <ButtonLink to="/services" size="lg" variant="onDark" trailing={<ArrowRight aria-hidden />}>
            See every price
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
