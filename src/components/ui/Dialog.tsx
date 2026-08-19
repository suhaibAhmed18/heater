import { useEffect, useId, useRef, type ReactElement, type ReactNode } from "react";
import { X } from "lucide-react";
import { cn } from "@/lib/cn";

interface Props {
  open: boolean;
  onClose: () => void;
  title: ReactNode;
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

/**
 * Native <dialog> via showModal(): focus trap, Escape, inert background and top layer for
 * free. Focus returns to the opener because the browser handles it.
 */
export function Dialog({ open, onClose, title, children, className, size = "md" }: Props): ReactElement {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => {
        // A click on the backdrop lands on the dialog element itself, not a child.
        if (e.target === ref.current) onClose();
      }}
      aria-labelledby={titleId}
      className={cn(
        "m-auto w-[calc(100vw-2rem)] rounded-lg bg-surface p-0 text-ink shadow-2xl backdrop:bg-dark/60 backdrop:backdrop-blur-sm",
        size === "sm" && "max-w-md",
        size === "md" && "max-w-xl",
        size === "lg" && "max-w-4xl",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-6 border-b border-line px-6 py-4">
        <h2 id={titleId} className="text-h3">
          {title}
        </h2>
        <button type="button" onClick={onClose} aria-label="Close dialog" className="-me-2 grid size-11 place-items-center rounded-md hover:bg-surface-2">
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <div className="px-6 py-6">{children}</div>
    </dialog>
  );
}
