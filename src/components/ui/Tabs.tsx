import { useId, useRef, useState, type KeyboardEvent, type ReactElement, type ReactNode } from "react";
import { cn } from "@/lib/cn";

export interface TabItem {
  id: string;
  label: ReactNode;
  content: ReactNode;
}

/** WAI-ARIA tabs with roving tabindex and arrow-key movement. */
export function Tabs({ items, defaultId, className, listClassName }: { items: TabItem[]; defaultId?: string; className?: string; listClassName?: string }): ReactElement {
  const [active, setActive] = useState(defaultId ?? items[0]?.id ?? "");
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: KeyboardEvent, i: number) => {
    const n = items.length;
    let next = i;
    if (e.key === "ArrowRight") next = (i + 1) % n;
    else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else return;
    e.preventDefault();
    const item = items[next];
    if (item) {
      setActive(item.id);
      refs.current[next]?.focus();
    }
  };

  return (
    <div className={className}>
      <div role="tablist" aria-orientation="horizontal" className={cn("flex flex-wrap gap-2 border-b border-line", listClassName)}>
        {items.map((it, i) => {
          const selected = it.id === active;
          return (
            <button
              key={it.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              role="tab"
              type="button"
              id={`${base}-tab-${it.id}`}
              aria-selected={selected}
              aria-controls={`${base}-panel-${it.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(it.id)}
              onKeyDown={(e) => onKey(e, i)}
              className={cn(
                "-mb-px min-h-11 border-b-2 px-4 font-medium transition-colors",
                selected ? "border-accent text-ink" : "border-transparent text-ink-3 hover:text-ink",
              )}
            >
              {it.label}
            </button>
          );
        })}
      </div>
      {items.map((it) => (
        <div
          key={it.id}
          role="tabpanel"
          id={`${base}-panel-${it.id}`}
          aria-labelledby={`${base}-tab-${it.id}`}
          hidden={it.id !== active}
          tabIndex={0}
          className="pt-6"
        >
          {it.content}
        </div>
      ))}
    </div>
  );
}
