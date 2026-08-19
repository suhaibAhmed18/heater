/**
 * Six questions, one screen each, then three prices.
 *
 * STATE LIVES IN THE URL (`?step=&home=&beds=…`). That is the whole architecture: a step is
 * linkable, the browser back button works through the flow for free, a refresh loses nothing,
 * and there is no store to keep in sync with anything. `readAnswers`/`writeAnswers` in
 * src/lib/quote.ts are the only translators.
 *
 * NO PRICING ARITHMETIC IN THIS FILE. Every number comes out of `quote(answers)`, which is a
 * pure function with 38 tests against it. A component that multiplies a price is a component
 * that will eventually disagree with the invoice.
 *
 * a11y contract:
 *  - each step is a <fieldset> with a <legend> carrying the question
 *  - the step heading is focused on change, so a screen reader lands on the new question
 *  - progress is an <ol> with aria-current="step" and a visible "Question 3 of 6"
 *  - chips are real radios; the checked state is a fill AND a tick, never colour alone
 *  - nothing advances without the change being announced
 */
import { useEffect, useRef, useState, type ReactElement } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, ArrowRight, Check, CheckCircle2, Phone, RotateCcw } from "lucide-react";
import { Meta } from "@/components/system/Meta";
import { routeFor } from "@/routes/manifest";
import { site } from "@/content/site";
import {
  QUESTIONS,
  TOTAL_STEPS,
  firstUnanswered,
  isComplete,
  quote,
  readAnswers,
  writeAnswers,
  type Beds,
  type Baths,
  type CurrentSystem,
  type HomeType,
  type QuoteAnswers,
  type QuoteOk,
} from "@/lib/quote";
import { money, telHref } from "@/lib/format";
import { cn } from "@/lib/cn";
import { Container } from "@/components/ui/Container";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Field, Input } from "@/components/ui/Field";

// ------------------------------------------------------------------------------------------
// The booking form that closes the flow
// ------------------------------------------------------------------------------------------

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s.-]{7,20}$/, "Enter a phone number we can call back."),
  email: z.email("Enter a valid email address."),
  address: z.string().trim().min(6, "Enter the address the boiler is going into."),
  week: z.string().min(1, "Choose a week that suits you."),
  // Honeypot: real users never fill this. A backend drops submissions where it is set.
  company: z.string().max(0).optional(),
});

type BookingInput = z.infer<typeof bookingSchema>;

const WEEKS = ["As soon as you can", "Within two weeks", "Within a month", "I am still deciding"];

// ------------------------------------------------------------------------------------------
// Chips
// ------------------------------------------------------------------------------------------

function Chip({
  name,
  value,
  label,
  hint,
  selected,
  onSelect,
}: {
  name: string;
  value: string;
  label: string;
  hint?: string;
  selected: boolean;
  onSelect: () => void;
}): ReactElement {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-start gap-3 border p-5 transition-colors duration-200 ease-in-out-soft",
        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
        selected
          ? "border-accent bg-accent text-accent-ink"
          : "border-line-strong bg-bg text-ink hover:border-accent hover:text-accent",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={selected}
        onChange={onSelect}
        className="sr-only"
      />
      <span
        aria-hidden
        className={cn(
          "mt-0.5 grid size-5 shrink-0 place-items-center border",
          selected ? "border-accent-ink bg-accent-ink text-accent" : "border-line-strong",
        )}
      >
        {selected && <Check className="size-3.5" strokeWidth={3.5} />}
      </span>
      <span>
        <span className="block font-display text-base font-semibold">{label}</span>
        {hint && (
          <span className={cn("mt-0.5 block text-sm", selected ? "text-accent-ink/80" : "text-ink-3")}>
            {hint}
          </span>
        )}
      </span>
    </label>
  );
}

// ------------------------------------------------------------------------------------------
// The result
// ------------------------------------------------------------------------------------------

function Result({ result, onRestart }: { result: QuoteOk; onRestart: () => void }): ReactElement {
  const [sent, setSent] = useState<BookingInput | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<BookingInput>({ resolver: zodResolver(bookingSchema), defaultValues: { week: "" } });

  const onSubmit = async (data: BookingInput) => {
    // BACKEND: POST /api/quotes with { answers, result, ...data }; respond 201 { id }.
    await new Promise((r) => setTimeout(r, 400));
    setSent(data);
  };

  return (
    <>
      <div className="border border-line bg-surface-2 p-8 sm:p-10">
        <Eyebrow>Your recommendation</Eyebrow>
        <h2 className="mt-5 text-h2">
          A {result.kw} kW {result.type === "combi" ? "combi" : "system boiler"}{" "}
          <span className="text-accent-bright">for {result.postcode}</span>
        </h2>
        <p className="prose-measure mt-5 text-lead">{result.reason}</p>
      </div>

      <ul className="mt-8 grid items-stretch gap-6 lg:grid-cols-3">
        {result.tiers.map((tier) => {
          const featured = tier.id === "recommended";
          return (
            <li key={tier.id} className="flex">
              <div
                className={cn(
                  "flex w-full flex-col bg-bg",
                  featured ? "border-2 border-accent-bright shadow-float" : "border border-line",
                )}
              >
                {featured && (
                  <p className="bg-accent py-2.5 text-center font-display text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-accent-ink">
                    Most chosen
                  </p>
                )}
                <div className="flex flex-1 flex-col p-8">
                  <h3 className="text-h3">{tier.name}</h3>
                  <p className="mt-1 text-sm text-ink-3">{tier.boiler}</p>

                  <p className="mt-6 flex items-start gap-1 font-display font-bold text-ink">
                    <span className="mt-1.5 text-[1.125rem] text-accent">£</span>
                    <span className="text-price">
                      {money(tier.totalPence, { compact: true }).replace("£", "")}
                    </span>
                  </p>
                  <p className="mt-2 font-display text-sm font-semibold text-ink-2">
                    supplied and fitted, inc. VAT
                  </p>
                  <p className="mt-1 text-sm text-ink-3">
                    or about {money(tier.monthlyPence, { compact: true })} a month over 24 months
                  </p>

                  <p className="mt-6 border-y border-line py-4">
                    <span className="block font-display text-[2rem] font-bold leading-none text-accent-bright">
                      {tier.guaranteeYears} years
                    </span>
                    <span className="mt-1.5 block font-display text-sm font-semibold text-ink">
                      manufacturer parts &amp; labour
                    </span>
                  </p>

                  <ul className="mt-5 flex-1 space-y-2.5">
                    {tier.includes.map((inc) => (
                      <li key={inc} className="flex items-start gap-3 text-sm leading-relaxed text-ink-2">
                        <Check aria-hidden className="mt-1 size-3.5 shrink-0 text-accent-bright" strokeWidth={3} />
                        {inc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      {result.extras.length > 0 && (
        <div className="mt-8 border border-line bg-bg p-8">
          <h3 className="text-h3">
            Your answers added <span className="text-accent-bright">these lines</span>
          </h3>
          <p className="mt-2 text-sm text-ink-2">
            Already inside every price above, and listed separately so you can see exactly what they are.
          </p>
          <ul className="mt-6 divide-y divide-line border-t border-line">
            {result.extras.map((e) => (
              <li key={e.id} className="py-5">
                <p className="flex items-end gap-3">
                  <span className="font-display text-base font-semibold text-ink">{e.label}</span>
                  <span aria-hidden className="leader mb-1.5 min-w-6 flex-1" />
                  <span className="whitespace-nowrap font-display text-base font-semibold text-accent">
                    {money(e.pricePence, { compact: true })}
                  </span>
                </p>
                <p className="mt-1.5 text-sm text-ink-3">{e.note}</p>
              </li>
            ))}
          </ul>
        </div>
      )}

      {/* Book it. */}
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_minmax(0,1.15fr)]">
        <div>
          <Eyebrow>Book this price</Eyebrow>
          <h3 className="mt-5 text-h2">
            Hold the price and <span className="text-accent-bright">pick a week</span>
          </h3>
          <p className="mt-5 text-lead">
            We ring you back to confirm the details and agree a date. Nothing is charged and nothing
            is committed until you say yes to a specific day.
          </p>
          <ButtonLink
            to={telHref(site.phone.e164)}
            size="lg"
            variant="outline"
            className="mt-8"
            leading={<Phone aria-hidden />}
          >
            Or just call {site.phone.display}
          </ButtonLink>
          <Button variant="ghost" size="sm" className="mt-4 block" onClick={onRestart} leading={<RotateCcw aria-hidden />}>
            Start the questions again
          </Button>
        </div>

        {sent ? (
          <div role="status" aria-live="polite" className="border border-accent-bright bg-bg p-8">
            <CheckCircle2 aria-hidden className="size-9 text-accent-bright" />
            <h4 className="mt-4 text-h3">Thanks, {sent.name.split(" ")[0]} — that price is held.</h4>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">
              We will ring {sent.phone} within one working day to confirm the date. In a live build
              this is what our server would have received:
            </p>
            <pre className="mt-5 overflow-x-auto bg-surface-2 p-4 text-xs leading-relaxed text-ink-2">
              {JSON.stringify({ ...sent, quote: { kw: result.kw, type: result.type, postcode: result.postcode } }, null, 2)}
            </pre>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-x-6 bg-surface-2 p-8 sm:grid-cols-2">
            <Field label="Your name" required error={errors.name?.message}>
              <Input autoComplete="name" {...register("name")} />
            </Field>
            <Field label="Phone" required error={errors.phone?.message}>
              <Input type="tel" inputMode="tel" autoComplete="tel" {...register("phone")} />
            </Field>
            <Field label="Email" required error={errors.email?.message} className="sm:col-span-2">
              <Input type="email" inputMode="email" autoComplete="email" {...register("email")} />
            </Field>
            <Field label="Installation address" required error={errors.address?.message} className="sm:col-span-2">
              <Input autoComplete="street-address" {...register("address")} />
            </Field>
            <fieldset className="sm:col-span-2">
              <legend className="mb-2 text-sm font-medium text-ink">
                When would you like it fitted?
                <span aria-hidden className="ms-1 text-danger">
                  *
                </span>
              </legend>
              <div className="grid gap-2 sm:grid-cols-2">
                {WEEKS.map((w) => (
                  <label
                    key={w}
                    className="flex cursor-pointer items-center gap-3 border border-line-strong bg-bg p-4 text-sm font-medium text-ink hover:border-accent has-[:checked]:border-accent has-[:checked]:bg-accent-soft has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
                  >
                    <input type="radio" value={w} className="size-4 accent-accent" {...register("week")} />
                    {w}
                  </label>
                ))}
              </div>
              <p role={errors.week ? "alert" : undefined} className={cn("min-h-5 pt-1.5 text-sm text-danger", !errors.week && "invisible")}>
                {errors.week?.message ?? " "}
              </p>
            </fieldset>
            <div className="hidden" aria-hidden>
              <label htmlFor="booking-company">Company</label>
              <input id="booking-company" tabIndex={-1} autoComplete="off" {...register("company")} />
            </div>
            <div className="sm:col-span-2">
              <Button type="submit" size="lg" disabled={isSubmitting} className="w-full" trailing={<ArrowRight aria-hidden />}>
                {isSubmitting ? "Sending…" : "Book this price"}
              </Button>
              <p className="mt-4 text-xs leading-relaxed text-ink-3">
                No deposit, no obligation. Your details are used only to arrange this installation.
              </p>
            </div>
          </form>
        )}
      </div>
    </>
  );
}

// ------------------------------------------------------------------------------------------
// The flow
// ------------------------------------------------------------------------------------------

export default function Quote(): ReactElement {
  const [params, setParams] = useSearchParams();
  const answers = readAnswers(params);
  const stepParam = Number(params.get("step"));
  // Never trust the URL past the first unanswered question — a shared link cannot skip ahead.
  const step = Math.min(Number.isInteger(stepParam) && stepParam >= 0 ? stepParam : 0, firstUnanswered(answers));

  const [postcode, setPostcode] = useState(answers.postcode ?? "");
  const [postcodeError, setPostcodeError] = useState<string | null>(null);
  const headingRef = useRef<HTMLParagraphElement>(null);
  const done = isComplete(answers);
  const result = done ? quote(answers as QuoteAnswers) : null;

  // Move focus to the new question so the change is announced rather than silent.
  useEffect(() => {
    if (!done) headingRef.current?.focus();
  }, [step, done]);

  const commit = (patch: Partial<QuoteAnswers>, nextStep: number) => {
    setParams(writeAnswers({ ...answers, ...patch }, nextStep), { replace: false });
  };

  const back = () => setParams(writeAnswers(answers, Math.max(0, step - 1)), { replace: false });
  const restart = () => setParams(writeAnswers({}, 0), { replace: false });

  const submitPostcode = () => {
    const r = quote({ ...(answers as QuoteAnswers), postcode });
    if (r.coverage === "invalid") return setPostcodeError(r.reason);
    if (r.coverage === "outside") {
      setPostcodeError(
        `We do not cover ${r.district}. Ring ${site.phone.display} if you are near the edge of a district — sometimes we can.`,
      );
      return;
    }
    setPostcodeError(null);
    commit({ postcode }, TOTAL_STEPS);
  };

  // Only read in the `step < QUESTIONS.length` branch below, where the index is in range.
  const q = QUESTIONS[Math.min(step, QUESTIONS.length - 1)]!;

  return (
    <>
      <Meta route={routeFor("/quote")} />

      <section className="bg-surface-2 py-14 sm:py-20" aria-labelledby="quote-title">
        <Container size="md">
          <Eyebrow>Fixed price, no visit</Eyebrow>
          <h1 id="quote-title" className="mt-5 text-h1">
            {result && result.coverage === "inside" ? (
              <>
                Three prices for <span className="text-accent-bright">your house</span>
              </>
            ) : (
              <>
                Six questions, <span className="text-accent-bright">two minutes</span>
              </>
            )}
          </h1>

          {/* Progress. Always present, so the length of the flow is never a surprise. */}
          <ol className="mt-9 flex flex-wrap gap-2">
            {Array.from({ length: TOTAL_STEPS }, (_, i) => {
              const complete = done || i < step;
              const current = !done && i === step;
              return (
                <li
                  key={i}
                  aria-current={current ? "step" : undefined}
                  className={cn(
                    "grid size-10 place-items-center font-display text-sm font-bold transition-colors",
                    current
                      ? "bg-accent text-accent-ink"
                      : complete
                        ? "bg-dark text-dark-ink"
                        : "border border-line-strong bg-bg text-ink-3",
                  )}
                >
                  {complete && !current ? <Check aria-hidden className="size-4" strokeWidth={3} /> : i + 1}
                  <span className="sr-only">
                    Question {i + 1} of {TOTAL_STEPS}
                    {complete && !current ? " — answered" : current ? " — current" : ""}
                  </span>
                </li>
              );
            })}
          </ol>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container size={result && result.coverage === "inside" ? "lg" : "md"}>
          {result && result.coverage === "inside" ? (
            <Result result={result} onRestart={restart} />
          ) : step < QUESTIONS.length ? (
            <fieldset>
              <legend className="w-full">
                <p
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-eyebrow font-semibold uppercase tracking-[0.18em] text-accent outline-none"
                >
                  Question {step + 1} of {TOTAL_STEPS}
                </p>
                <span className="mt-4 block font-display text-h2 font-semibold text-ink">{q.legend}</span>
                <span className="prose-measure mt-4 block text-lead">{q.help}</span>
              </legend>

              <div className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {q.choices.map((c) => {
                  const selected =
                    q.key === "staying"
                      ? answers.staying === (c.value === "yes")
                      : String(answers[q.key] ?? "") === c.value;
                  return (
                    <Chip
                      key={c.value}
                      name={q.key}
                      value={c.value}
                      label={c.label}
                      hint={c.hint}
                      selected={selected}
                      onSelect={() => {
                        const patch: Partial<QuoteAnswers> =
                          q.key === "home"
                            ? { home: c.value as HomeType }
                            : q.key === "beds"
                              ? { beds: Number(c.value) as Beds }
                              : q.key === "baths"
                                ? { baths: Number(c.value) as Baths }
                                : q.key === "current"
                                  ? { current: c.value as CurrentSystem }
                                  : { staying: c.value === "yes" };
                        commit(patch, step + 1);
                      }}
                    />
                  );
                })}
              </div>

              {step > 0 && (
                <Button variant="ghost" size="md" className="mt-9 px-0" onClick={back} leading={<ArrowLeft aria-hidden />}>
                  Previous question
                </Button>
              )}
            </fieldset>
          ) : (
            <div>
              <p className="font-display text-eyebrow font-semibold uppercase tracking-[0.18em] text-accent">
                Question {TOTAL_STEPS} of {TOTAL_STEPS}
              </p>
              <h2
                ref={headingRef as unknown as React.RefObject<HTMLHeadingElement>}
                tabIndex={-1}
                className="mt-4 text-h2 outline-none"
              >
                What is your postcode?
              </h2>
              <p className="prose-measure mt-4 text-lead">
                The outward half is enough — S7 will do. It confirms we cover you and sets the install
                dates we can offer.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  submitPostcode();
                }}
                noValidate
                className="mt-9 flex max-w-lg flex-col items-start gap-3 sm:flex-row"
              >
                <Field label="Postcode" className="w-full" error={postcodeError ?? undefined}>
                  <Input
                    value={postcode}
                    onChange={(e) => setPostcode(e.target.value)}
                    autoComplete="postal-code"
                    placeholder="S7 1FR"
                    className="uppercase"
                  />
                </Field>
                <Button type="submit" size="lg" className="sm:mt-7" trailing={<ArrowRight aria-hidden />}>
                  See my prices
                </Button>
              </form>

              <Button variant="ghost" size="md" className="mt-6 px-0" onClick={back} leading={<ArrowLeft aria-hidden />}>
                Previous question
              </Button>
            </div>
          )}
        </Container>
      </section>
    </>
  );
}
