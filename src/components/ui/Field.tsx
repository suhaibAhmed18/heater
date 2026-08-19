/**
 * Form primitives with the a11y wiring done once: <label for>, aria-describedby for hint +
 * error, aria-invalid, aria-required, and an error slot that stays in the layout (no CLS).
 * Works with react-hook-form `register` — pass `error={errors.x?.message}`.
 */
import { createContext, forwardRef, useContext, useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";

interface FieldCtx {
  id: string;
  describedBy: string | undefined;
  invalid: boolean;
  required: boolean;
}
const Ctx = createContext<FieldCtx | null>(null);

interface FieldProps {
  label: ReactNode;
  hint?: ReactNode;
  error?: string | undefined;
  required?: boolean;
  /** Visually hide the label (still announced). Use only where a placeholder-style layout is deliberate. */
  hideLabel?: boolean;
  className?: string;
  children: ReactNode;
}

export function Field({ label, hint, error, required = false, hideLabel = false, className, children }: FieldProps): ReactElement {
  const id = useId();
  const hintId = hint ? `${id}-hint` : undefined;
  const errId = `${id}-err`;
  const describedBy = [hintId, error ? errId : undefined].filter(Boolean).join(" ") || undefined;
  return (
    <Ctx.Provider value={{ id, describedBy, invalid: Boolean(error), required }}>
      <div className={cn("flex flex-col gap-1.5", className)}>
        <label htmlFor={id} className={cn("text-sm font-medium text-ink", hideLabel && "sr-only")}>
          {label}
          {required && (
            <span aria-hidden className="ms-1 text-danger">
              *
            </span>
          )}
        </label>
        {hint && (
          <p id={hintId} className="text-sm text-ink-3">
            {hint}
          </p>
        )}
        {children}
        {/* Error slot always occupies one line so validation never shifts layout. */}
        <p id={errId} role={error ? "alert" : undefined} className={cn("min-h-5 text-sm text-danger", !error && "invisible")}>
          {error ?? " "}
        </p>
      </div>
    </Ctx.Provider>
  );
}

function useField(): FieldCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("Input/Textarea/Select must be inside <Field>");
  return ctx;
}

const CONTROL =
  "w-full min-h-12 rounded-md border bg-surface px-4 text-base text-ink placeholder:text-ink-3 " +
  "border-line-strong hover:border-ink-3 focus:border-accent " +
  "aria-[invalid=true]:border-danger transition-colors duration-150";

export const Input = forwardRef<HTMLInputElement, ComponentPropsWithoutRef<"input">>(function Input({ className, ...rest }, ref) {
  const f = useField();
  return (
    <input
      ref={ref}
      id={f.id}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cn(CONTROL, className)}
      {...rest}
    />
  );
});

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentPropsWithoutRef<"textarea">>(function Textarea({ className, rows = 4, ...rest }, ref) {
  const f = useField();
  return (
    <textarea
      ref={ref}
      id={f.id}
      rows={rows}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cn(CONTROL, "min-h-28 py-3", className)}
      {...rest}
    />
  );
});

const CHEVRON =
  "data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2216%22 height=%2216%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%235f646d%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>";

export const Select = forwardRef<HTMLSelectElement, ComponentPropsWithoutRef<"select">>(function Select({ className, children, style, ...rest }, ref) {
  const f = useField();
  return (
    <select
      ref={ref}
      id={f.id}
      aria-describedby={f.describedBy}
      aria-invalid={f.invalid || undefined}
      aria-required={f.required || undefined}
      className={cn(CONTROL, "appearance-none bg-[length:16px] bg-[position:right_1rem_center] bg-no-repeat pe-10", className)}
      style={{ backgroundImage: `url("${CHEVRON}")`, ...style }}
      {...rest}
    >
      {children}
    </select>
  );
});

/** A group of radios/checkboxes with a real <fieldset>/<legend>. */
export function Fieldset({ legend, hint, error, className, children }: { legend: ReactNode; hint?: ReactNode; error?: string | undefined; className?: string; children: ReactNode }): ReactElement {
  const id = useId();
  return (
    <fieldset className={cn("min-w-0 border-0 p-0", className)} aria-describedby={error ? `${id}-err` : hint ? `${id}-hint` : undefined} aria-invalid={error ? true : undefined}>
      <legend className="mb-2 text-sm font-medium text-ink">{legend}</legend>
      {hint && (
        <p id={`${id}-hint`} className="mb-2 text-sm text-ink-3">
          {hint}
        </p>
      )}
      {children}
      <p id={`${id}-err`} role={error ? "alert" : undefined} className={cn("min-h-5 text-sm text-danger", !error && "invisible")}>
        {error ?? " "}
      </p>
    </fieldset>
  );
}

/** Radio or checkbox rendered as a selectable card; the input stays a real input. */
export function ChoiceCard({ type = "radio", label, description, className, ...rest }: ComponentPropsWithoutRef<"input"> & { label: ReactNode; description?: ReactNode }): ReactElement {
  const id = useId();
  return (
    <label
      htmlFor={id}
      className={cn(
        "relative flex cursor-pointer items-start gap-3 rounded-md border border-line-strong bg-surface p-4 hover:border-ink-3",
        "has-[:checked]:border-accent has-[:checked]:bg-accent-soft",
        "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent has-[:focus-visible]:outline-offset-2",
        className,
      )}
    >
      <input id={id} type={type} className="mt-1 size-4 shrink-0 accent-accent" {...rest} />
      <span className="flex flex-col">
        <span className="font-medium text-ink">{label}</span>
        {description && <span className="text-sm text-ink-3">{description}</span>}
      </span>
    </label>
  );
}
