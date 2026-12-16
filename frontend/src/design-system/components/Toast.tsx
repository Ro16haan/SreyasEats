import { CircleCheck, CircleX, Info, X, type LucideIcon } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useMemo, useState, type ReactNode } from "react";
import { cx } from "../../lib/cx";
import { duration, easeStandard } from "../motion";
import { ToastContext, type ToastInput, type ToastTone } from "../toastContext";

type ToastRecord = Required<Pick<ToastInput, "tone" | "title">> &
  Pick<ToastInput, "description"> & { id: string };

const MAX_VISIBLE = 3;
/* Errors stay longer, because they usually need to be read and acted on. */
const LIFETIME_MS: Record<ToastTone, number> = { success: 5000, info: 5000, error: 8000 };

const toneIcon: Record<ToastTone, { icon: LucideIcon; className: string }> = {
  success: { icon: CircleCheck, className: "text-success" },
  info: { icon: Info, className: "text-info" },
  error: { icon: CircleX, className: "text-danger" },
};

function ToastCard({ toast, onDismiss }: { toast: ToastRecord; onDismiss: (id: string) => void }) {
  /* The countdown pauses while the pointer or keyboard focus is on the toast. */
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setTimeout(() => onDismiss(toast.id), LIFETIME_MS[toast.tone]);
    return () => window.clearTimeout(timer);
  }, [paused, toast.id, toast.tone, onDismiss]);

  const { icon: Icon, className } = toneIcon[toast.tone];

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.98 }}
      transition={{ duration: duration.base, ease: easeStandard }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-card border border-edge bg-surface py-2 pr-2 pl-4 shadow-soft-lg"
    >
      <Icon aria-hidden="true" className={cx("mt-2.5 size-5 shrink-0", className)} />
      <div className="min-w-0 flex-1 py-2">
        <p className="font-bold text-ink">{toast.title}</p>
        {toast.description && <p className="mt-0.5 text-sm text-ink-muted">{toast.description}</p>}
      </div>
      <button
        type="button"
        aria-label="Dismiss notification"
        onClick={() => onDismiss(toast.id)}
        className="flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:bg-cream-100 hover:text-ink"
      >
        <X aria-hidden="true" className="size-5" />
      </button>
    </motion.div>
  );
}

const regionClasses = "flex w-full flex-col items-center gap-2 sm:items-end";

/**
 * Wrap the app in this once. It keeps the list of toasts and draws them:
 * bottom-centre on phones, top-right on larger screens.
 *
 * Accessibility: the two live regions are always in the page, so screen
 * readers announce new toasts. Success and info are announced politely
 * (after the current sentence); errors are announced at once.
 */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);

  const dismiss = useCallback((id: string) => {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }, []);

  const showToast = useCallback((toast: ToastInput) => {
    const record: ToastRecord = {
      id: crypto.randomUUID(),
      tone: toast.tone ?? "info",
      title: toast.title,
      description: toast.description,
    };
    setToasts((current) => [...current, record].slice(-MAX_VISIBLE));
  }, []);

  const value = useMemo(() => ({ showToast }), [showToast]);
  const errors = toasts.filter((toast) => toast.tone === "error");
  const others = toasts.filter((toast) => toast.tone !== "error");

  return (
    <ToastContext value={value}>
      {children}
      <div className="pointer-events-none fixed inset-x-0 bottom-0 z-50 flex flex-col gap-2 p-4 sm:inset-x-auto sm:top-0 sm:right-0 sm:bottom-auto sm:w-96">
        <div role="status" aria-live="polite" className={regionClasses}>
          <AnimatePresence>
            {others.map((toast) => (
              <ToastCard key={toast.id} toast={toast} onDismiss={dismiss} />
            ))}
          </AnimatePresence>
        </div>
        <div role="alert" aria-live="assertive" className={regionClasses}>
          <AnimatePresence>
            {errors.map((toast) => (
              <ToastCard key={toast.id} toast={toast} onDismiss={dismiss} />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </ToastContext>
  );
}
