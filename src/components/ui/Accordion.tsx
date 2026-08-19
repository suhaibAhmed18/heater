import { useId, useState, type ReactElement, type ReactNode } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/cn";

export interface AccordionItem {
  id: string;
  q: ReactNode;
  a: ReactNode;
}

/**
 * WAI-ARIA disclosure pattern: a real <button aria-expanded aria-controls> per item, panel
 * region labelled by its button. Single-open by default. Works with the keyboard for free.
 *
 * Styled as the design's ruled stack: each row is a bordered rectangle, and the open row's
 * marker fills orange. The marker is a plus that rotates into a minus — a chevron would be a
 * fourth arrow direction on a page that already uses three.
 */
export function Accordion({
  items,
  defaultOpen,
  className,
}: {
  items: AccordionItem[];
  defaultOpen?: string;
  className?: string;
}): ReactElement {
  const [open, setOpen] = useState<string | null>(defaultOpen ?? null);
  const base = useId();
  return (
    <div className={cn("space-y-3", className)}>
      {items.map((item) => {
        const isOpen = open === item.id;
        const btnId = `${base}-${item.id}-btn`;
        const panelId = `${base}-${item.id}-panel`;
        return (
          <div key={item.id} className={cn("border bg-bg", isOpen ? "border-accent-bright" : "border-line")}>
            <h3 className="m-0 text-base font-normal">
              <button
                type="button"
                id={btnId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : item.id)}
                className="flex w-full items-center justify-between gap-6 p-6 text-start font-display text-[1.0625rem] font-semibold text-ink hover:text-accent sm:text-h3"
              >
                <span>{item.q}</span>
                <span
                  aria-hidden
                  className={cn(
                    "grid size-9 shrink-0 place-items-center transition-colors duration-200",
                    isOpen ? "bg-accent text-accent-ink" : "bg-surface-2 text-accent",
                  )}
                >
                  <Plus
                    className={cn("size-4 transition-transform duration-300 ease-out-soft", isOpen && "rotate-45")}
                    strokeWidth={2.5}
                  />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              hidden={!isOpen}
              className="prose-measure px-6 pb-6 text-sm leading-relaxed text-ink-2"
            >
              {item.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}
