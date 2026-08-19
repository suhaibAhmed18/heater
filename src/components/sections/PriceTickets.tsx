/**
 * Three tickets. The price is the largest thing on each one, "fitted, inc. VAT" is welded to
 * it so it can never be read as a supply-only figure, and the guarantee length is set nearly
 * as large — because the guarantee is what buyers actually compare.
 *
 * The middle ticket carries the orange flag and the only lifted card on the page. Everything
 * else is separated by a hairline, which is why that one lift reads as a recommendation
 * rather than as styling.
 *
 * Prices come from `SAMPLE_QUOTE` — a real run of the pricing function against a typical
 * Sheffield semi — so the numbers on Home can never drift from the numbers in /quote.
 */
import type { ReactElement } from "react";
import { ArrowRight, Check } from "lucide-react";
import { SAMPLE_QUOTE, type Tier } from "@/lib/quote";
import { money } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/system/Reveal";
import { cn } from "@/lib/cn";

function Ticket({ tier, featured }: { tier: Tier; featured: boolean }): ReactElement {
  return (
    <div
      className={cn(
        "relative flex h-full w-full flex-col bg-bg",
        featured ? "border-2 border-accent-bright shadow-float" : "border border-line",
      )}
    >
      {featured && (
        <p className="bg-accent py-2.5 text-center font-display text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-accent-ink">
          Most chosen
        </p>
      )}

      <div className={cn("flex flex-1 flex-col p-8 sm:p-10", featured && "sm:pt-8")}>
      <h3 className="text-h3">{tier.name}</h3>
      <p className="mt-1 text-sm text-ink-3">{tier.boiler}</p>

      <p className="mt-7 flex items-start gap-1 font-display font-bold text-ink">
        <span className="mt-2 text-[1.25rem] text-accent-bright">£</span>
        <span className="text-price">{money(tier.totalPence, { compact: true }).replace("£", "")}</span>
      </p>
      <p className="mt-2 font-display text-sm font-semibold text-ink-2">
        supplied and fitted, inc. VAT
      </p>
      <p className="mt-1 text-sm text-ink-3">
        or about {money(tier.monthlyPence, { compact: true })} a month over 24 months
      </p>

      <p className="mt-7 border-y border-line py-5">
        <span className="block font-display text-[2.5rem] font-bold leading-none text-accent-bright">
          {tier.guaranteeYears} years
        </span>
        <span className="mt-2 block font-display text-sm font-semibold text-ink">
          manufacturer parts &amp; labour guarantee
        </span>
      </p>

      <ul className="mt-6 flex-1 space-y-3">
        {tier.includes.map((inc) => (
          <li key={inc} className="flex items-start gap-3 text-sm leading-relaxed text-ink-2">
            <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-accent-bright" strokeWidth={3} />
            {inc}
          </li>
        ))}
      </ul>

      <ButtonLink
        to="/quote"
        size="lg"
        variant={featured ? "primary" : "outline"}
        className="mt-8 w-full"
        trailing={<ArrowRight aria-hidden />}
      >
        Price this for my house
      </ButtonLink>
      </div>
    </div>
  );
}

export function PriceTickets(): ReactElement {
  const [essential, recommended, best] = SAMPLE_QUOTE.tiers;

  return (
    <Section
      space="lg"
      align="center"
      ghost="Boilers"
      eyebrow="Fitted prices"
      title={
        <>
          Three prices for a <span className="text-accent-bright">three-bedroom semi</span>
        </>
      }
      lead={`${SAMPLE_QUOTE.reason} Answer six questions and these become the prices for your house.`}
    >
      {/* The middle ticket runs full height; the outer two are inset, which is what makes the
          recommendation read as a lift rather than as a bigger box. */}
      <ul className="grid items-stretch gap-8 lg:grid-cols-3 lg:gap-6">
        {[essential, recommended, best].map((tier, i) => (
          <Reveal as="li" key={tier.id} delay={i * 0.07} className={cn("flex", i !== 1 && "lg:my-7")}>
            <Ticket tier={tier} featured={tier.id === "recommended"} />
          </Reveal>
        ))}
      </ul>
      <p className="mt-10 text-center text-sm text-ink-3">
        Sample prices for a {SAMPLE_QUOTE.kw} kW {SAMPLE_QUOTE.type} in {SAMPLE_QUOTE.town}. Nothing is
        added on the day except an unsafe gas supply or asbestos in the flue route — both quoted as
        their own line before we carry on.
      </p>
    </Section>
  );
}
