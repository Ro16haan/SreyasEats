import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { cx } from "../../lib/cx";

export type DialogProps = {
  open: boolean;
  /** Called when the person closes it: close button, Esc key or a tap outside. */
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Action buttons, shown in a bar at the bottom. */
  footer?: ReactNode;
};

/**
 * Shared base for Modal and BottomSheet, built on the browser's own <dialog>.
 * showModal() gives us the hard parts for free: focus is trapped inside,
 * the page behind cannot be used, Esc closes it, and focus returns to the
 * button that opened it.
 */
export function DialogBase({
  open,
  onClose,
  title,
  children,
  footer,
  presentation,
}: DialogProps & { presentation: "modal" | "sheet" }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClose={onClose}
      onClick={(event) => {
        /* A click on the dimmed backdrop lands on the <dialog> element itself. */
        if (event.target === event.currentTarget) onClose();
      }}
      className={cx(
        "fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[85svh] w-full max-w-none flex-col",
        "overflow-hidden rounded-t-sheet bg-surface p-0 text-ink shadow-soft-lg open:flex",
        "animate-sheet-up backdrop:animate-backdrop-in backdrop:bg-brand-navy/50",
        presentation === "sheet"
          ? "sm:max-w-xl"
          : "sm:inset-0 sm:m-auto sm:h-fit sm:max-w-md sm:animate-dialog-in sm:rounded-sheet",
      )}
    >
      {/* The grab handle hints that this is a sheet. Hidden when shown as a centred modal. */}
      <span
        aria-hidden="true"
        className={cx(
          "mx-auto mt-2 h-1.5 w-10 shrink-0 rounded-full bg-cream-300",
          presentation === "modal" && "sm:hidden",
        )}
      />
      <header className="flex items-start justify-between gap-3 py-2 pr-2 pl-5">
        <h2 id={titleId} className="pt-2 text-xl font-bold text-brand-navy">
          {title}
        </h2>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:bg-cream-100 hover:text-ink"
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </header>
      <div className="overflow-y-auto px-5 pb-5">{children}</div>
      {footer && (
        <footer className="flex flex-col-reverse gap-2 border-t border-edge px-5 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:flex-row sm:justify-end">
          {footer}
        </footer>
      )}
    </dialog>
  );
}
