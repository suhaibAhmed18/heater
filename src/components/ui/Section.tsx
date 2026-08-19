import { useId, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";
import { Eyebrow } from "./Eyebrow";
import { GhostWord } from "./GhostWord";

type Tone = "bg" | "surface" | "surface-2" | "dark" | "accent";

const TONES: Record<Tone, string> = {
  bg: "bg-bg text-ink-2",
  surface: "bg-surface text-ink-2",
  "surface-2": "bg-surface-2 text-ink-2",
  dark: "on-dark bg-dark text-dark-ink-2",
  accent: "bg-accent text-accent-ink",
};

type Props = Omit<ComponentPropsWithoutRef<"section">, "title"> & {
  tone?: Tone;
  /** Renders the orange-rule label, the h2 and the lead, and wires aria-labelledby. */
  eyebrow?: string;
  title?: ReactNode;
  lead?: ReactNode;
  /** One word, set enormous in outline behind the heading. Decorative; repeat the eyebrow's subject. */
  ghost?: string;
  space?: "sm" | "md" | "lg" | "xl";
  containerSize?: "sm" | "md" | "lg" | "xl" | "full";
  align?: "start" | "center";
  headerAside?: ReactNode;
};

/** Bands breathe: the reference runs ~120px of air on a desktop content band. */
const SPACE = {
  sm: "py-10 sm:py-12",
  md: "py-16 sm:py-20",
  lg: "py-20 sm:py-28",
  xl: "py-24 sm:py-36",
};

export function Section({
  tone = "bg",
  eyebrow,
  title,
  lead,
  ghost,
  space = "md",
  containerSize = "lg",
  align = "start",
  headerAside,
  className,
  children,
  ...rest
}: Props): ReactElement {
  const id = useId();
  const headingId = title ? `${id}-title` : undefined;
  const onDark = tone === "dark";
  const hasHeader = Boolean(eyebrow || title || lead);

  return (
    <section className={cn("relative", TONES[tone], SPACE[space], className)} aria-labelledby={headingId} {...rest}>
      <Container size={containerSize}>
        {hasHeader && (
          <div
            className={cn(
              "relative mb-12 sm:mb-16",
              align === "center" && "mx-auto max-w-3xl text-center",
              headerAside && "flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between",
            )}
          >
            {/* Clipped to the header block so the watermark never pushes the band wider. */}
            {ghost && (
              <span aria-hidden className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden">
                <GhostWord onDark={onDark} className="static">
                  {ghost}
                </GhostWord>
              </span>
            )}
            {/* `relative` so the heading paints over the absolutely-positioned ghost word. */}
            <div className={cn("relative", align === "center" && "mx-auto")}>
              {eyebrow && (
                <Eyebrow onDark={onDark} align={align} className="mb-5">
                  {eyebrow}
                </Eyebrow>
              )}
              {title && (
                <h2 id={headingId} className={cn("text-h2", onDark && "text-dark-ink")}>
                  {title}
                </h2>
              )}
              {lead && (
                <p
                  className={cn(
                    "mt-5 max-w-2xl text-lead",
                    align === "center" && "mx-auto",
                    onDark ? "text-dark-ink-2" : tone === "accent" ? "text-accent-ink/90" : "text-ink-2",
                  )}
                >
                  {lead}
                </p>
              )}
            </div>
            {headerAside && <div className="shrink-0">{headerAside}</div>}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
