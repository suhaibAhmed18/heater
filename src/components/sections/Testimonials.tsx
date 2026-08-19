/**
 * Three reviews, each on a white card with a hairline, an orange quote glyph and the suburb
 * named. The suburb is the whole point: a national lead-generator cannot write "Nether Edge",
 * and a Sheffield household reads it as the difference between a neighbour and a call centre.
 */
import type { ReactElement } from "react";
import { ArrowRight, Quote } from "lucide-react";
import { REVIEWS, RATING } from "@/content/proof";
import { monthYear } from "@/lib/format";
import { ButtonLink } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { Stars } from "@/components/ui/Stars";
import { InitialsAvatar } from "@/components/brand/InitialsAvatar";
import { Reveal } from "@/components/system/Reveal";

const initialsOf = (name: string): string =>
  name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

export function Testimonials({ count = 3 }: { count?: number }): ReactElement {
  const reviews = REVIEWS.slice(0, count);

  return (
    <Section
      tone="surface-2"
      space="lg"
      align="center"
      ghost="Reviews"
      eyebrow="Testimonials"
      title={
        <>
          What Sheffield <span className="text-accent-bright">actually says</span> about us
        </>
      }
      lead={`${RATING.value} out of 5 from ${RATING.count} reviews, and every one of them names the street it came from.`}
    >
      <ul className="grid gap-6 lg:grid-cols-3">
        {reviews.map((r, i) => (
          <Reveal as="li" key={r.name + r.date} delay={i * 0.07} className="flex">
            <figure className="flex w-full flex-col border border-line bg-bg p-8">
              <Quote aria-hidden className="size-9 text-accent-bright" strokeWidth={1.25} />
              <Stars value={r.rating} className="mt-5" label={`${r.rating} out of 5`} />
              <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink-2">{r.body}</blockquote>
              <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                <InitialsAvatar initials={initialsOf(r.name)} />
                <span>
                  <span className="block font-display text-base font-semibold text-ink">{r.name}</span>
                  <span className="mt-0.5 block text-sm text-ink-3">
                    {r.suburb} · {r.tag} · {monthYear(r.date)}
                  </span>
                </span>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>

      <div className="mt-12 flex justify-center">
        <ButtonLink to="/reviews" size="lg" variant="outline" trailing={<ArrowRight aria-hidden />}>
          Read all {RATING.count} reviews
        </ButtonLink>
      </div>
    </Section>
  );
}
