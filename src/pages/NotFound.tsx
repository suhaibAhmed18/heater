/**
 * The mark broken into a flat line, and the three things a lost visitor actually wants.
 * `noindex` comes from the props form of <Meta> — a 404 must never enter the index.
 */
import type { ReactElement } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { Meta } from "@/components/system/Meta";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function NotFound(): ReactElement {
  return (
    <>
      <Meta
        title="Page not found"
        description="That page does not exist. Head back to the fixed-price quote, the price list, or ring us."
        path="/404"
        noindex
      />
      <section className="py-24 sm:py-36" aria-labelledby="nf-title">
        <Container size="md" className="text-center">
          <Eyebrow align="center">Error 404</Eyebrow>

          {/* The seven peaks, flattened. */}
          <svg
            viewBox="0 0 120 24"
            role="img"
            aria-hidden
            focusable="false"
            className="mx-auto mt-10 h-8 w-full max-w-md text-accent-bright"
          >
            <polyline
              points="0,12 20,12 30,12 45,12 60,12 75,12 90,12 105,12 120,12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <h1 id="nf-title" className="mt-10 text-h1">
            No heat <span className="text-accent-bright">here either</span>
          </h1>
          <p className="mx-auto mt-6 max-w-lg text-lead">
            That page does not exist — or it did, and we retired it. The three places worth going
            instead are below.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <ButtonLink to="/quote" size="lg" trailing={<ArrowRight aria-hidden />}>
              Get my fixed price
            </ButtonLink>
            <ButtonLink to="/services" size="lg" variant="outline" trailing={<ArrowRight aria-hidden />}>
              Every price, written down
            </ButtonLink>
            <ButtonLink to={telHref(site.phone.e164)} size="lg" variant="secondary" leading={<Phone aria-hidden />}>
              {site.phone.display}
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  );
}
