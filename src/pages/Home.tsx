/**
 * The ground alternates white → cream → white → navy on a deliberately uneven rhythm, and two
 * blocks straddle a seam (the lane tiles over the hero, the stats card over the navy band) so
 * the page reads as one column of pressed-together plates rather than a stack of boxes.
 *
 * Order is an argument, not a menu: what it costs, who we are, what we do, what each job costs,
 * one question answered on the spot, why the sizing is right, how it works, the three prices,
 * what Sheffield says, the remaining objections, where we go, and the ask.
 */
import type { ReactElement } from "react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { HOME_FAQS } from "@/content/proof";
import { faqPage, localBusiness } from "@/lib/schema";
import { Hero } from "@/components/sections/Hero";
import { LaneTiles } from "@/components/sections/LaneTiles";
import { AboutSplit } from "@/components/sections/AboutSplit";
import { ServiceGrid } from "@/components/sections/ServiceGrid";
import { PriceMenu } from "@/components/sections/PriceMenu";
import { QuoteStarter } from "@/components/sections/QuoteStarter";
import { ProofBand } from "@/components/sections/ProofBand";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { CtaBanner } from "@/components/sections/CtaBanner";
import { PriceTickets } from "@/components/sections/PriceTickets";
import { Testimonials } from "@/components/sections/Testimonials";
import { FaqBand } from "@/components/sections/FaqBand";
import { AreasBand } from "@/components/sections/AreasBand";
import { FinalCta } from "@/components/sections/FinalCta";

export default function Home(): ReactElement {
  return (
    <>
      <Meta
        route={routeFor("/")}
        jsonLd={[localBusiness(site, { image: "/og.jpg" }), faqPage(HOME_FAQS)]}
      />
      <Hero />
      <LaneTiles />
      <AboutSplit />
      <ServiceGrid />
      <PriceMenu />
      <QuoteStarter />
      <ProofBand />
      <HowItWorks />
      <CtaBanner
        title="Most Sheffield boilers are fitted"
        highlight="within the week"
        image="/images/homes-03.webp"
        alt="A terrace of red-brick Sheffield houses under a bright winter sky"
      >
        Two slots every week are held back for households with no heat at all. Everyone else picks a
        date from the calendar at the end of the quote.
      </CtaBanner>
      <PriceTickets />
      <Testimonials />
      <FaqBand />
      <AreasBand />
      <FinalCta />
    </>
  );
}
