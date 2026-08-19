/**
 * The price menu: one line, one number, no asterisk. A leader rule runs from the item to the
 * price so the eye tracks across two columns without a table, and "included" is printed as a
 * word rather than as £0 — because £0 invites the question and the word closes it.
 *
 * `groups` defaults to the first two on Home and takes the full list on /services.
 * The £ sign is set as a superscript, which is the one typographic flourish in the design.
 */
import type { ReactElement } from "react";
import { ArrowRight } from "lucide-react";
import { PRICE_MENU, type MenuGroup } from "@/content/services";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/system/Reveal";

/** Splits "from £1,825" into its lead-in, the symbol and the figure so the £ can be raised. */
function Price({ value }: { value: string }): ReactElement {
  const m = /^(.*?)£([\d,]+)$/.exec(value);
  if (!m) {
    return <span className="font-display text-base font-semibold text-accent">{value}</span>;
  }
  const [, prefix, figure] = m;
  return (
    <span className="whitespace-nowrap font-display font-semibold text-ink">
      {prefix && <span className="text-[0.8125rem] font-medium text-ink-3">{prefix}</span>}
      <span className="align-super text-[0.75rem] text-accent">£</span>
      <span className="text-[1.375rem] leading-none">{figure}</span>
    </span>
  );
}

export function PriceMenu({
  groups = PRICE_MENU.slice(0, 2),
  showCta = true,
  ghost = "Prices",
}: {
  groups?: MenuGroup[];
  showCta?: boolean;
  ghost?: string;
}): ReactElement {
  return (
    <Section
      space="lg"
      align="center"
      ghost={ghost}
      eyebrow="Additional services"
      title={
        <>
          Our <span className="text-accent-bright">flexible pricing</span> plans
        </>
      }
      lead="Every job we do often enough to have a number for. The rest is quoted before we start it, never after."
    >
      <div className="grid gap-x-16 gap-y-14 lg:grid-cols-2">
        {groups.map((group, gi) => (
          <Reveal key={group.title} delay={gi * 0.06}>
            <h3 className="border-b border-line pb-4 text-h3">{group.title}</h3>
            <ul className="mt-2">
              {group.items.map((item) => (
                <li key={item.label} className="py-5">
                  <p className="flex items-end gap-3">
                    <span className="font-display text-base font-semibold text-ink">{item.label}</span>
                    <span aria-hidden className="leader mb-1.5 min-w-6 flex-1" />
                    {item.price === "included" ? (
                      <span className="font-display text-base font-semibold text-accent">included</span>
                    ) : (
                      <Price value={item.price} />
                    )}
                  </p>
                  {item.note && <p className="mt-1 text-sm text-ink-3">{item.note}</p>}
                </li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>

      {showCta && (
        <div className="mt-14 flex justify-center">
          <ButtonLink to="/services" size="lg" trailing={<ArrowRight aria-hidden />}>
            See every price
          </ButtonLink>
        </div>
      )}
    </Section>
  );
}
