/**
 * Three numbered steps down the left, an engineer between them, and the callback form on a
 * cream panel to the right — the band where the page stops explaining and starts asking.
 *
 * The step numbers are the design's outline discs (a ring, not a fill) joined by a dotted
 * spine, so the sequence reads as a sequence without a diagram.
 *
 * The form is deliberately three fields. Anything longer competes with /quote, which is the
 * page that actually prices the job; this one only books a phone call.
 */
import { useState, type ReactElement } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Field, Input } from "@/components/ui/Field";
import { Reveal } from "@/components/system/Reveal";

const STEPS = [
  { n: "01", title: "Answer six questions", body: "Property, bedrooms, bathrooms, what you have now, whether it moves, postcode." },
  { n: "02", title: "Pick one of three prices", body: "Essential, Recommended or Best — each fitted, inc. VAT, with the guarantee written next to it." },
  { n: "03", title: "Pick your install day", body: "Choose a date from the calendar. Most Sheffield installs happen inside the same week." },
];

const callbackSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  phone: z
    .string()
    .trim()
    .regex(/^[+()\d\s.-]{7,20}$/, "Enter a phone number we can call back."),
  email: z.email("Enter a valid email address.").or(z.literal("")),
  // Honeypot: real users never fill this. A backend drops submissions where it is set.
  company: z.string().max(0).optional(),
});

type CallbackInput = z.infer<typeof callbackSchema>;

export function HowItWorks(): ReactElement {
  const [sent, setSent] = useState<CallbackInput | null>(null);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CallbackInput>({ resolver: zodResolver(callbackSchema), defaultValues: { email: "" } });

  const onSubmit = async (data: CallbackInput) => {
    // BACKEND: POST /api/callbacks with `data`; respond 201 { id }. Nothing is sent from the demo.
    await new Promise((r) => setTimeout(r, 400));
    setSent(data);
  };

  return (
    <section className="pb-20 pt-24 sm:pb-28 sm:pt-32" aria-labelledby="how-title">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[1.05fr_0.9fr] lg:gap-16">
          <div>
            <Eyebrow>How it works</Eyebrow>
            <h2 id="how-title" className="mt-6 text-h2">
              A price in two minutes, <span className="text-accent-bright">a boiler within the week</span>
            </h2>
            <p className="mt-6 max-w-xl text-lead">
              No appointment to book before you can find out what it costs, and nobody sitting in your
              front room working out what you can afford.
            </p>

            <ol className="mt-10 space-y-0">
              {STEPS.map((s, i) => (
                <Reveal as="li" key={s.n} delay={i * 0.07} className="flex gap-6">
                  <span className="flex flex-col items-center">
                    <span
                      aria-hidden
                      className="grid size-14 shrink-0 place-items-center rounded-pill border border-line font-display text-lg font-bold text-accent"
                    >
                      {s.n}
                    </span>
                    {i < STEPS.length - 1 && (
                      <span aria-hidden className="my-2 w-px flex-1 border-l border-dashed border-line" />
                    )}
                  </span>
                  <span className="pb-10">
                    <span className="block font-display text-h3 font-semibold text-ink">{s.title}</span>
                    <span className="mt-2 block text-sm leading-relaxed text-ink-2">{s.body}</span>
                  </span>
                </Reveal>
              ))}
            </ol>

          </div>

          <Reveal delay={0.1} className="bg-surface-2 p-8 sm:p-10 lg:self-start">
            <h3 className="text-h3">
              Book a <span className="text-accent">free callback</span> from one of our engineers
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-ink-2">
              Ten minutes on the phone with the person who would do the work. No sales script — we do
              not have one.
            </p>

            {sent ? (
              <div role="status" aria-live="polite" className="mt-8 border border-line bg-bg p-6">
                <CheckCircle2 aria-hidden className="size-8 text-accent-bright" />
                <p className="mt-3 font-display text-h3 font-semibold text-ink">
                  Thanks, {sent.name.split(" ")[0]}.
                </p>
                <p className="mt-2 text-sm text-ink-2">
                  We will ring {sent.phone} within one working day. In a live build this is what our
                  server would have received:
                </p>
                <pre className="mt-4 overflow-x-auto bg-surface-2 p-4 text-xs leading-relaxed text-ink-2">
                  {JSON.stringify(sent, null, 2)}
                </pre>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8">
                <Field label="Your name" required error={errors.name?.message}>
                  <Input autoComplete="name" {...register("name")} />
                </Field>
                <Field label="Phone number" required error={errors.phone?.message}>
                  <Input type="tel" inputMode="tel" autoComplete="tel" {...register("phone")} />
                </Field>
                <Field label="Email" hint="Optional — for the written summary." error={errors.email?.message}>
                  <Input type="email" inputMode="email" autoComplete="email" {...register("email")} />
                </Field>
                <div className="hidden" aria-hidden>
                  <label htmlFor="callback-company">Company</label>
                  <input id="callback-company" tabIndex={-1} autoComplete="off" {...register("company")} />
                </div>
                <Button type="submit" size="lg" disabled={isSubmitting} className="mt-2 w-full" trailing={<ArrowRight aria-hidden />}>
                  {isSubmitting ? "Sending…" : "Send request"}
                </Button>
                <p className="mt-4 text-xs leading-relaxed text-ink-3">
                  No spam, no obligation. Your details are used only to return this call.
                </p>
              </form>
            )}
          </Reveal>
        </div>

        {/* The photograph runs the full width under both columns rather than sitting at the
            foot of the taller one, where it would leave a column of dead white beside it. */}
        <Reveal delay={0.05}>
          <img
            src="/images/engineer-02.webp"
            alt="A Gas Safe engineer commissioning a wall-hung boiler on the bench"
            width={1600}
            height={600}
            loading="lazy"
            decoding="async"
            className="mt-14 aspect-[21/7] w-full object-cover object-[50%_35%] sm:aspect-[21/6]"
          />
        </Reveal>
      </Container>
    </section>
  );
}
