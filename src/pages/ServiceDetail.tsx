/**
 * One component, four routes: the slug picks the record out of src/content/services.ts and an
 * unknown slug renders the 404 page rather than an empty shell.
 *
 * Every service page runs the same six bands in the same order — banner, the price and what it
 * buys, how the job goes, the questions, the reviews for THAT job, and where to go next. Same
 * structure, different substance, which is what keeps four pages honest instead of padded.
 */
import type { ReactElement } from "react";
import { useParams } from "react-router-dom";
import { ArrowRight, Check, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { serviceBySlug } from "@/content/services";
import { REVIEWS, type ReviewTag } from "@/content/proof";
import { breadcrumb, faqPage, service as serviceSchema } from "@/lib/schema";
import { monthYear, telHref } from "@/lib/format";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Stars } from "@/components/ui/Stars";
import { PageHero } from "@/components/sections/PageHero";
import { FaqBand } from "@/components/sections/FaqBand";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/system/Reveal";
import NotFound from "./NotFound";

/** The review tag that belongs to each service page, so a page never shows a stranger's job. */
const TAG_FOR: Record<string, ReviewTag> = {
  "new-boiler": "New boiler",
  "boiler-service-repair": "Service & repair",
  "central-heating": "Central heating",
  "heat-pump-ready": "Heat-pump ready",
};

export default function ServiceDetail(): ReactElement {
  const { slug = "" } = useParams();
  const svc = serviceBySlug(slug);
  if (!svc) return <NotFound />;

  const route = routeFor(svc.path);
  const related = svc.related.map(serviceBySlug).filter((s) => s !== undefined);
  const reviews = REVIEWS.filter((r) => r.tag === TAG_FOR[svc.slug]).slice(0, 3);

  return (
    <>
      <Meta
        route={route}
        image={svc.image.src}
        jsonLd={[
          serviceSchema(site, {
            name: svc.label,
            description: route.description,
            path: svc.path,
            type: svc.serviceType,
          }),
          breadcrumb(site, [
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: svc.label, path: svc.path },
          ]),
          faqPage(svc.faqs),
        ]}
      />

      <PageHero
        eyebrow={svc.eyebrow}
        title={svc.h1}
        image={svc.image.src}
        imageAlt={svc.image.alt}
        crumbs={[{ label: "Services", to: "/services" }, { label: svc.label }]}
      />

      {/* The price, what it buys, and the two ways to act on it. */}
      <section className="py-20 sm:py-28" aria-labelledby="included-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <img
                src={svc.image.src}
                alt={svc.image.alt}
                width={svc.image.width}
                height={svc.image.height}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3.2] w-full object-cover"
              />
              <p className="absolute -bottom-8 left-0 bg-accent px-8 py-6 text-accent-ink sm:-left-6">
                <span className="block font-display text-[2rem] font-bold leading-none">
                  {svc.price.figure}
                </span>
                <span className="mt-2 block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em]">
                  {svc.price.qualifier}
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:pt-4">
              <Eyebrow>What it includes</Eyebrow>
              <h2 id="included-title" className="mt-6 text-h2">
                Everything on this list is <span className="text-accent-bright">in the price</span>
              </h2>
              <p className="mt-6 text-lead">{svc.lead}</p>

              <ul className="mt-8 space-y-4">
                {svc.included.map((inc) => (
                  <li key={inc} className="flex items-start gap-3.5">
                    <Check aria-hidden className="mt-1 size-4 shrink-0 text-accent-bright" strokeWidth={3} />
                    <span className="text-sm leading-relaxed text-ink-2">{inc}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-10 flex flex-wrap gap-4">
                <ButtonLink to="/quote" size="lg" trailing={<ArrowRight aria-hidden />}>
                  Get my fixed price
                </ButtonLink>
                <ButtonLink
                  to={telHref(site.phone.e164)}
                  size="lg"
                  variant="outline"
                  leading={<Phone aria-hidden />}
                >
                  {site.phone.display}
                </ButtonLink>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* How the job actually goes. */}
      <Section
        tone="surface-2"
        space="lg"
        align="center"
        ghost="Process"
        eyebrow="How it works"
        title={
          <>
            Three steps, and <span className="text-accent-bright">you control two of them</span>
          </>
        }
      >
        <ol className="grid gap-px bg-line sm:grid-cols-3">
          {svc.steps.map((step, i) => (
            <Reveal as="li" key={step.title} delay={i * 0.07} className="bg-bg p-8 sm:p-10">
              <span
                aria-hidden
                className="grid size-14 place-items-center rounded-pill border border-line font-display text-lg font-bold text-accent"
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-h3">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-2">{step.body}</p>
            </Reveal>
          ))}
        </ol>
      </Section>

      <FaqBand items={svc.faqs} eyebrow={`${svc.label} — questions`} />

      {reviews.length > 0 && (
        <Section
          tone="surface-2"
          space="lg"
          align="center"
          eyebrow="Reviews for this job"
          title={
            <>
              What people said after <span className="text-accent-bright">we did exactly this</span>
            </>
          }
        >
          <ul className="grid gap-6 lg:grid-cols-3">
            {reviews.map((r, i) => (
              <Reveal as="li" key={r.name + r.date} delay={i * 0.07} className="flex">
                <figure className="flex w-full flex-col border border-line bg-bg p-8">
                  <Stars value={r.rating} label={`${r.rating} out of 5`} />
                  <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-ink-2">{r.body}</blockquote>
                  <figcaption className="mt-6 border-t border-line pt-5 text-sm">
                    <span className="font-display text-base font-semibold text-ink">{r.name}</span>
                    <span className="mt-0.5 block text-ink-3">
                      {r.suburb} · {monthYear(r.date)}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </ul>
        </Section>
      )}

      {related.length > 0 && (
        <Section
          space="lg"
          eyebrow="Related"
          title={
            <>
              While we are <span className="text-accent-bright">in the house</span>
            </>
          }
        >
          <ul className="grid gap-px bg-line sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="flex bg-bg">
                <Link to={r.path} className="group flex w-full flex-col p-8 transition-colors hover:bg-surface-2">
                  <h3 className="text-h3 group-hover:text-accent">{r.label}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-ink-2">{r.lead.split(". ")[0]}.</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-[0.8125rem] font-semibold tracking-[0.02em] text-accent">
                    {r.price.figure}
                    <ArrowRight
                      aria-hidden
                      className="size-3.5 transition-transform duration-200 ease-out-soft group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>
      )}

      <FinalCta />
    </>
  );
}
