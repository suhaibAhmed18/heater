/**
 * Where the vans go, and a box that answers the question directly.
 *
 * No map tile: an embedded map is a third-party script, a layout shift and a cookie banner, and
 * it answers a question nobody asked. The postcode check answers the only one they did, offline,
 * against the same `isCovered` the quote flow uses — so the two can never disagree.
 */
import { useState, type ReactElement } from "react";
import { ArrowRight, CheckCircle2, MapPin, XCircle } from "lucide-react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import { breadcrumb } from "@/lib/schema";
import { isCovered, parsePostcode, townFor } from "@/lib/quote";
import { Section } from "@/components/ui/Section";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Field, Input } from "@/components/ui/Field";
import { PageHero } from "@/components/sections/PageHero";
import { FinalCta } from "@/components/sections/FinalCta";
import { Reveal } from "@/components/system/Reveal";

/** The districts, grouped by the town we would name on the quote. */
const DISTRICTS: { town: string; codes: string }[] = [
  { town: "Sheffield", codes: "S1–S14, S17, S20, S35, S36" },
  { town: "Dronfield", codes: "S18" },
  { town: "Eckington", codes: "S21" },
  { town: "Rotherham", codes: "S25, S26, S60–S66" },
  { town: "Hope Valley & Hathersage", codes: "S32, S33" },
  { town: "Chesterfield", codes: "S40–S45" },
  { town: "Barnsley", codes: "S70–S75" },
  { town: "Worksop", codes: "S80, S81" },
  { town: "Doncaster", codes: "DN1–DN12" },
  { town: "Bakewell", codes: "DE45" },
];

type Check = { state: "covered"; town: string; postcode: string } | { state: "outside"; postcode: string } | { state: "invalid"; reason: string } | null;

export default function ServiceAreas(): ReactElement {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Check>(null);

  const check = () => {
    const parsed = parsePostcode(value);
    if (!parsed.ok) return setResult({ state: "invalid", reason: parsed.reason });
    if (!isCovered(parsed.district)) return setResult({ state: "outside", postcode: parsed.postcode });
    setResult({ state: "covered", town: townFor(parsed.district), postcode: parsed.postcode });
  };

  return (
    <>
      <Meta
        route={routeFor("/service-areas")}
        jsonLd={[
          breadcrumb(site, [
            { name: "Home", path: "/" },
            { name: "Areas we cover", path: "/service-areas" },
          ]),
        ]}
      />

      <PageHero
        eyebrow="Coverage"
        title="Sheffield, and about"
        highlight="forty minutes around it"
        lead="If your postcode is on this page the price you see is the price you pay. There is no travel line on any of our invoices, ever."
        image="/images/homes-01.webp"
        imageAlt="A long terrace of Sheffield stone houses running downhill"
        crumbs={[{ label: "Areas we cover" }]}
      />

      <Section
        space="lg"
        eyebrow="Postcode districts"
        title={
          <>
            Ten towns, <span className="text-accent-bright">one price list</span>
          </>
        }
        lead="The town in the left column is the one we would name on your quote and on the Gas Safe building notice."
        headerAside={
          <ButtonLink to="/quote" size="md" trailing={<ArrowRight aria-hidden />}>
            Get my fixed price
          </ButtonLink>
        }
      >
        <ul className="grid gap-px bg-line sm:grid-cols-2">
          {DISTRICTS.map((d, i) => (
            <Reveal as="li" key={d.town} delay={Math.min(i, 6) * 0.04} className="flex items-center gap-5 bg-bg px-7 py-6">
              <MapPin aria-hidden className="size-5 shrink-0 text-accent-bright" strokeWidth={1.75} />
              <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <span className="font-display text-h3 font-semibold text-ink">{d.town}</span>
                <span className="font-display text-base font-semibold text-accent">{d.codes}</span>
              </span>
            </Reveal>
          ))}
        </ul>
      </Section>

      <Section
        tone="surface-2"
        space="lg"
        align="center"
        ghost="Coverage"
        eyebrow="Check yours"
        title={
          <>
            Type your postcode and <span className="text-accent-bright">find out now</span>
          </>
        }
        lead="The outward half is enough — S7 will do. This is the same check the quote flow runs, so the two can never disagree."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            check();
          }}
          noValidate
          className="mx-auto flex max-w-xl flex-col items-start gap-3 sm:flex-row"
        >
          <Field
            label="Your postcode"
            className="w-full"
            error={result?.state === "invalid" ? result.reason : undefined}
          >
            <Input
              value={value}
              onChange={(e) => setValue(e.target.value)}
              autoComplete="postal-code"
              inputMode="text"
              placeholder="S7 1FR"
              className="uppercase"
            />
          </Field>
          <Button type="submit" size="lg" className="sm:mt-7" trailing={<ArrowRight aria-hidden />}>
            Check
          </Button>
        </form>

        <div aria-live="polite" className="mx-auto mt-2 max-w-xl">
          {result?.state === "covered" && (
            <p className="flex items-start gap-3 border border-accent-bright bg-bg p-6 text-start">
              <CheckCircle2 aria-hidden className="mt-0.5 size-5 shrink-0 text-accent-bright" />
              <span>
                <span className="block font-display text-h3 font-semibold text-ink">
                  Yes — {result.postcode} is in {result.town}.
                </span>
                <span className="mt-2 block text-sm text-ink-2">
                  We fit there every week, at the prices published on this site.
                </span>
              </span>
            </p>
          )}
          {result?.state === "outside" && (
            <p className="flex items-start gap-3 border border-line bg-bg p-6 text-start">
              <XCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-ink-3" />
              <span>
                <span className="block font-display text-h3 font-semibold text-ink">
                  {result.postcode} is outside our patch.
                </span>
                <span className="mt-2 block text-sm text-ink-2">
                  We would rather say so than quote a job we cannot get back to in an hour if the
                  boiler locks out in January. Ring {site.phone.display} if you are close to the edge
                  of a district — sometimes we can.
                </span>
              </span>
            </p>
          )}
        </div>
      </Section>

      <FinalCta />
    </>
  );
}
