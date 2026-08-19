/**
 * Four names, four faces we do not have, and the promise they all work to.
 *
 * The engineers carry designed initials rather than stock portraits: the photo library has no
 * consistent portrait set, and one stock face beside three real ones reads as fake instantly.
 * Working shots appear elsewhere on the site as job photography, never as a person.
 */
import type { ReactElement } from "react";
import { ArrowRight, Award, BadgeCheck, HandCoins, ShieldCheck } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { ENGINEERS } from "@/content/proof";
import { breadcrumb } from "@/lib/schema";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { IconCircle } from "@/components/ui/IconCircle";
import { InitialsAvatar } from "@/components/brand/InitialsAvatar";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/system/Reveal";

const CREDENTIALS: { icon: LucideIcon; title: string; body: string }[] = [
  {
    icon: BadgeCheck,
    title: "Gas Safe registered",
    body: "As a business, and every engineer carries their own ID card with the appliance types they are qualified for. Ask at the door.",
  },
  {
    icon: ShieldCheck,
    title: "£5m public liability",
    body: "Plus a twelve-month workmanship guarantee that covers what we did, on top of whatever the manufacturer covers on the boiler.",
  },
  {
    icon: Award,
    title: "Manufacturer trained",
    body: "Ideal, Vaillant and Worcester Bosch accreditation, which is what lets us register the ten and twelve-year guarantees on the day.",
  },
  {
    icon: HandCoins,
    title: "The price promise",
    body: "The number you accept is the number on the invoice. Only an unsafe gas supply or asbestos in the flue route can change it, and both are quoted before we carry on.",
  },
];

export default function About(): ReactElement {
  const years = new Date().getFullYear() - site.foundingYear;

  return (
    <>
      <Meta
        route={routeFor("/about")}
        jsonLd={[
          breadcrumb(site, [
            { name: "Home", path: "/" },
            { name: "Our engineers", path: "/about" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="About us"
        title="Four engineers,"
        highlight="one price list"
        lead={`Fitting heating across Sheffield since ${site.foundingYear}. No subcontractors, no lead-generation middleman, and no van that turns up with a different name on the side.`}
        image="/images/engineer-02.webp"
        imageAlt="A Gas Safe engineer commissioning a wall-hung boiler in a bright workshop"
        crumbs={[{ label: "Our engineers" }]}
      />

      <section className="py-20 sm:py-28" aria-labelledby="story-title">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal className="relative">
              <img
                src="/images/engineer-08.webp"
                alt="An engineer's gloved hands fitting a pump onto a heating manifold"
                width={1200}
                height={900}
                loading="lazy"
                decoding="async"
                className="aspect-[4/3.4] w-full object-cover"
              />
              <p className="absolute -left-2 -top-6 bg-dark px-7 py-5 text-center sm:-left-6 sm:-top-8">
                <span className="block font-display text-[2rem] font-bold leading-none text-accent-on-dark">
                  Since {site.foundingYear}
                </span>
                <span className="mt-1.5 block font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-dark-ink-2">
                  {years} years on Sheffield boilers
                </span>
              </p>
            </Reveal>

            <Reveal delay={0.08} className="lg:pt-6">
              <Eyebrow>Our story</Eyebrow>
              <h2 id="story-title" className="mt-6 text-h2">
                We published the price list because{" "}
                <span className="text-accent-bright">nobody else would</span>
              </h2>
              <div className="prose-measure mt-6 space-y-5 text-lead">
                <p>
                  Marcus started the firm in {site.foundingYear} after a decade of being sent into
                  people's houses with a laminated brochure and three price tiers he was told to read
                  out in a particular order. The whole ritual existed to find out what a household
                  could be talked into, not what the building needed.
                </p>
                <p>
                  So we took the sales visit out. Six questions cover the things that genuinely change
                  a boiler price — heat loss, bathrooms, what is coming out and whether it moves — and
                  everything else we do often enough has a number published against it. If a job has a
                  genuine complication we would rather find it on a free ten-minute video call than
                  pretend it does not exist and add it to the invoice afterwards.
                </p>
                <p>
                  There are four of us. You will be told which one is coming, and it will be that one.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <Section
        tone="surface-2"
        space="lg"
        align="center"
        ghost="Engineers"
        eyebrow="The people"
        title={
          <>
            The four people who <span className="text-accent-bright">actually turn up</span>
          </>
        }
        lead="Each of them works a patch, which is why the reviews below name streets rather than star ratings."
      >
        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {ENGINEERS.map((e, i) => (
            <Reveal as="li" key={e.name} delay={i * 0.06} className="bg-bg p-8 sm:p-10">
              <div className="flex items-center gap-5">
                <InitialsAvatar initials={e.initials} className="size-16 text-xl" />
                <div>
                  <h3 className="text-h3">{e.name}</h3>
                  <p className="mt-1 text-sm text-ink-3">{e.role}</p>
                </div>
              </div>
              <p className="mt-5 font-display text-[0.6875rem] font-semibold uppercase tracking-[0.14em] text-accent">
                Mostly works {e.patch} · with us since {e.since}
              </p>
              <blockquote className="mt-5 border-s-2 border-accent-bright ps-5 text-sm leading-relaxed text-ink-2">
                “{e.quote}”
                <footer className="mt-3 text-ink-3">— {e.quoteBy}</footer>
              </blockquote>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section
        space="lg"
        align="center"
        eyebrow="Credentials"
        title={
          <>
            The paperwork, <span className="text-accent-bright">in plain English</span>
          </>
        }
      >
        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {CREDENTIALS.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.06} className="flex gap-6 bg-bg p-8 sm:p-10">
              <IconCircle icon={c.icon} variant="outline" />
              <div>
                <h3 className="text-h3">{c.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-2">{c.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 flex justify-center">
          <ButtonLink to="/services" size="lg" variant="outline" trailing={<ArrowRight aria-hidden />}>
            Read the price list they all work to
          </ButtonLink>
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
