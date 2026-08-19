/**
 * Every review, filterable by the job we actually did. The filter is a row of toggle buttons
 * with `aria-pressed` rather than a tablist: there is one panel, not four, and the count is
 * announced politely so a screen-reader user knows the grid changed under them.
 */
import { useMemo, useState, type ReactElement } from "react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { REVIEWS, RATING, type ReviewTag } from "@/content/proof";
import { breadcrumb } from "@/lib/schema";
import { monthYear } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Stars } from "@/components/ui/Stars";
import { InitialsAvatar } from "@/components/brand/InitialsAvatar";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/system/Reveal";

const TAGS: ReviewTag[] = ["New boiler", "Service & repair", "Central heating", "Heat-pump ready"];

const initialsOf = (name: string): string =>
  name
    .split(/[\s.]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");

export default function Reviews(): ReactElement {
  const [filter, setFilter] = useState<ReviewTag | null>(null);
  const shown = useMemo(() => (filter ? REVIEWS.filter((r) => r.tag === filter) : REVIEWS), [filter]);

  return (
    <>
      <Meta
        route={routeFor("/reviews")}
        jsonLd={[
          breadcrumb(site, [
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Testimonials"
        title="What Sheffield says"
        highlight="about us"
        lead={`${RATING.value} out of 5 from ${RATING.count} reviews. Every one names the suburb it came from, because that is the only part a national lead-generator cannot copy.`}
        image="/images/homes-03.webp"
        imageAlt="Terraced houses climbing a Sheffield hillside"
        crumbs={[{ label: "Reviews" }]}
      />

      {/* The aggregate, straddling the banner edge. */}
      <div className="relative z-10 -mt-14">
        <Container>
          <div className="flex flex-col items-center gap-6 bg-bg px-8 py-10 text-center shadow-float sm:flex-row sm:justify-center sm:gap-12 sm:text-start">
            <p>
              <span className="block font-display text-[3.5rem] font-bold leading-none text-accent-bright">
                {RATING.value}
              </span>
              <span className="mt-2 block font-display text-sm font-semibold text-ink">out of 5</span>
            </p>
            <div>
              <Stars value={RATING.value} />
              <p className="mt-3 max-w-md text-sm leading-relaxed text-ink-2">
                {RATING.count} reviews collected across Google, Checkatrade-style vetted-trader listings
                and our own post-installation email. Nothing is filtered and nothing is bought.
              </p>
            </div>
          </div>
        </Container>
      </div>

      <Section space="lg">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="me-2 font-display text-eyebrow font-semibold uppercase tracking-[0.18em] text-ink-3">
            Filter
          </span>
          {[null, ...TAGS].map((t) => {
            const active = filter === t;
            return (
              <button
                key={t ?? "all"}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(t)}
                className={cn(
                  "min-h-11 border px-5 font-display text-sm font-semibold transition-colors duration-200",
                  active
                    ? "border-accent bg-accent text-accent-ink"
                    : "border-line-strong bg-bg text-ink hover:border-accent hover:text-accent",
                )}
              >
                {t ?? "All reviews"}
              </button>
            );
          })}
        </div>

        <p aria-live="polite" className="mt-6 text-sm text-ink-3">
          Showing {shown.length} of {REVIEWS.length} published reviews
          {filter ? ` for ${filter.toLowerCase()}` : ""}.
        </p>

        <ul className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {shown.map((r, i) => (
            <Reveal as="li" key={r.name + r.date} delay={Math.min(i, 6) * 0.05} className="flex">
              <figure className="flex w-full flex-col border border-line bg-bg p-8">
                <div className="flex items-center justify-between gap-4">
                  <Stars value={r.rating} label={`${r.rating} out of 5`} />
                  <span className="font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-accent">
                    {r.tag}
                  </span>
                </div>
                <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink-2">{r.body}</blockquote>
                <figcaption className="mt-7 flex items-center gap-4 border-t border-line pt-6">
                  <InitialsAvatar initials={initialsOf(r.name)} />
                  <span>
                    <span className="block font-display text-base font-semibold text-ink">{r.name}</span>
                    <span className="mt-0.5 block text-sm text-ink-3">
                      {r.suburb} · {monthYear(r.date)}
                    </span>
                  </span>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </ul>
      </Section>

      <FinalCta />
    </>
  );
}
