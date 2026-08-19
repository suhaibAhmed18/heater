/**
 * The questions people ask before they will trust a price on a screen. Heading and a phone
 * escape hatch on the left, the accordion on the right — because the person who still has a
 * question after five answers wants to talk to somebody.
 */
import type { ReactElement } from "react";
import { Phone } from "lucide-react";
import { HOME_FAQS } from "@/content/proof";
import { site } from "@/content/site";
import { telHref } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Accordion } from "@/components/ui/Accordion";

export function FaqBand({
  items = HOME_FAQS,
  eyebrow = "Before you book",
}: {
  items?: { q: string; a: string }[];
  eyebrow?: string;
}): ReactElement {
  return (
    <section className="py-20 sm:py-28" aria-labelledby="faq-title">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-16">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id="faq-title" className="mt-6 text-h2">
              Questions we get <span className="text-accent-bright">every week</span>
            </h2>
            <p className="mt-6 text-lead">
              If yours is not here, ring us. You will get an engineer, not a call handler reading
              from a card.
            </p>
            <ButtonLink
              to={telHref(site.phone.e164)}
              size="lg"
              variant="outline"
              className="mt-8"
              leading={<Phone aria-hidden />}
            >
              {site.phone.display}
            </ButtonLink>
          </div>

          <Accordion
            defaultOpen="faq-0"
            items={items.map((f, i) => ({ id: `faq-${i}`, q: f.q, a: <p>{f.a}</p> }))}
          />
        </div>
      </Container>
    </section>
  );
}
