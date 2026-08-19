/**
 * The last band before the footer: a photograph flush to the left, solid orange to the right,
 * and a white disc straddling the seam. It is the reference's newsletter block doing an honest
 * job — this trade does not want an email address, it wants a postcode.
 *
 * The orange here is `--color-accent`, not `--color-accent-bright`: the band carries 16px body
 * copy in white, which has to clear 4.5:1 (it measures 5.13:1).
 */
import type { ReactElement } from "react";
import { ArrowRight, Send } from "lucide-react";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function FinalCta(): ReactElement {
  return (
    <section className="pb-20 pt-20 sm:pb-28 sm:pt-28" aria-labelledby="final-cta-title">
      <Container>
        <div className="relative grid items-stretch md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]">
          <img
            src="/images/homes-02.webp"
            alt="A row of red-brick Sheffield terraces on a bright winter afternoon"
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="h-56 w-full object-cover md:h-full"
          />

          {/* The disc sits on the seam; hidden below md where the two blocks stack. */}
          <span
            aria-hidden
            className="absolute left-[calc(40%-2.5rem)] top-1/2 hidden size-20 -translate-y-1/2 place-items-center rounded-pill bg-bg text-accent md:grid"
          >
            <Send className="size-8" strokeWidth={1.5} />
          </span>

          <div className="bg-accent px-8 py-14 text-accent-ink sm:px-12 md:py-16 md:pl-24 lg:pl-28">
            <h2 id="final-cta-title" className="text-h2 text-accent-ink">
              Find out what yours costs
            </h2>
            <p className="mt-5 max-w-lg text-lead text-accent-ink/90">
              Six questions, two minutes, three fitted prices inc. VAT. No survey visit, no salesman,
              and nothing to unsubscribe from afterwards.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <ButtonLink to="/quote" size="lg" variant="secondary" trailing={<ArrowRight aria-hidden />}>
                Get my fixed price
              </ButtonLink>
              <ButtonLink
                to={telHref(site.phone.e164)}
                size="lg"
                variant="onDark"
                className="hover:bg-dark hover:text-dark-ink"
              >
                Or call {site.phone.display}
              </ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
