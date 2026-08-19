/**
 * The price hub. Everything the firm does often enough to have a number for, in one place, so
 * a visitor comparing three quotes can check ours without filling anything in.
 */
import type { ReactElement } from "react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { PRICE_MENU } from "@/content/services";
import { breadcrumb } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { PageHero } from "@/components/sections/PageHero";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { PriceMenu } from "@/components/sections/PriceMenu";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Services(): ReactElement {
  return (
    <>
      <Meta
        route={routeFor("/services")}
        jsonLd={[
          breadcrumb(site, [
            { name: "Home", path: "/" },
            { name: "Every price, written down", path: "/services" },
          ]),
        ]}
      />
      <PageHero
        eyebrow="Our services"
        title="Every price,"
        highlight="written down"
        lead="One line, one number, no asterisk. If a job is not on this list it is because we quote it before we start it, never after."
        image="/images/engineer-06.webp"
        imageAlt="Gloved hands working on a copper heating manifold"
        crumbs={[{ label: "Services" }]}
      />

      <Section
        space="lg"
        align="center"
        eyebrow="What we do"
        title={
          <>
            Six things, and we do <span className="text-accent-bright">all of them ourselves</span>
          </>
        }
        lead="No subcontractors, no lead-generation middleman, no van that turns up with a different name on the side."
      >
        <ServiceGrid layout="full" />
      </Section>

      <PriceMenu groups={PRICE_MENU} showCta={false} ghost="Pricing" />

      <CtaBanner
        title="Not sure which of these"
        highlight="your house needs?"
        image="/images/engineer-03.webp"
        alt="Valves and a pressure gauge on a newly installed heating manifold"
      >
        Answer six questions and the quote tells you — including when the answer is "nothing yet,
        yours has years left in it".
      </CtaBanner>

      <FinalCta />
    </>
  );
}
