/**
 * THE SIGNATURE. Question 1 of 6 is not a link to the quote flow — it is the quote flow,
 * rendered in a band on the home page. A visitor has answered something about their house
 * before they have read a second paragraph, and the answer travels to /quote in the URL.
 *
 * Laid out as the design's half-bleed split: photograph running off the left edge of the
 * viewport, cream ground on the right carrying the control. The chips are real radios in a
 * real fieldset, and the selected state is never colour alone — a tick appears with it.
 */
import { useState, type ReactElement } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { QUESTIONS, TOTAL_STEPS, writeAnswers, type HomeType } from "@/lib/quote";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";

/** QUESTIONS is a non-empty literal array; the assertion is checked by src/lib/quote.test.ts. */
const Q1 = QUESTIONS[0]!;

export function QuoteStarter(): ReactElement {
  const [home, setHome] = useState<HomeType | null>(null);
  const navigate = useNavigate();

  const go = () => {
    const params = writeAnswers(home ? { home } : {}, home ? 1 : 0);
    navigate(`/quote?${params.toString()}`);
  };

  return (
    <section className="bg-surface-2" aria-labelledby="starter-title">
      <div className="grid lg:grid-cols-2">
        <img
          src="/images/controls-05.webp"
          alt="A hand setting the target temperature on a smart room thermostat"
          width={1200}
          height={900}
          loading="lazy"
          decoding="async"
          className="h-64 w-full object-cover sm:h-96 lg:h-full"
        />

        <div className="px-6 py-16 sm:px-10 sm:py-20 lg:py-24 lg:pl-16 lg:pr-8 xl:pl-24">
          <div className="max-w-xl">
            <Eyebrow>Two minutes, no visit</Eyebrow>
            <h2 id="starter-title" className="mt-6 text-h2">
              Start with the <span className="text-accent-bright">only question</span> that changes
              everything
            </h2>
            <p className="mt-6 text-lead">
              Heat loss sets the boiler size, and the shape of the building sets the heat loss. Answer
              this one here and the next five take about ninety seconds.
            </p>

            <fieldset className="mt-10">
              <legend className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-eyebrow font-semibold uppercase tracking-[0.18em] text-accent">
                  Question 1 of {TOTAL_STEPS}
                </span>
                <span className="font-display text-h3 font-semibold text-ink">{Q1.legend}</span>
              </legend>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {Q1.choices.map((c) => {
                  const selected = home === c.value;
                  return (
                    <label
                      key={c.value}
                      className={cn(
                        "inline-flex cursor-pointer items-center gap-2 border px-5 py-3 font-display text-[0.9375rem] font-semibold",
                        "transition-colors duration-200 ease-in-out-soft",
                        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent",
                        selected
                          ? "border-accent bg-accent text-accent-ink"
                          : "border-line-strong bg-bg text-ink hover:border-accent hover:text-accent",
                      )}
                    >
                      <input
                        type="radio"
                        name="starter-home"
                        value={c.value}
                        checked={selected}
                        onChange={() => setHome(c.value as HomeType)}
                        className="sr-only"
                      />
                      {selected && <Check aria-hidden className="size-4 shrink-0" strokeWidth={3} />}
                      {c.label}
                    </label>
                  );
                })}
              </div>
            </fieldset>

            <div className="mt-9 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-3">No home visit · no hidden extras · no salesman</p>
              <Button size="lg" onClick={go} trailing={<ArrowRight aria-hidden />}>
                Next question
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
