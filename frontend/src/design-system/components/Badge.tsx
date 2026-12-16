import { FlaskConical, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cx } from "../../lib/cx";
import {
  orderStatusMeta,
  paymentStatusMeta,
  type OrderStatus,
  type PaymentStatus,
  type Tone,
} from "../status";

const toneClasses: Record<Tone, string> = {
  info: "bg-info-soft text-info",
  success: "bg-success-soft text-success",
  warning: "bg-warning-soft text-warning",
  danger: "bg-danger-soft text-danger",
  neutral: "bg-cream-200 text-cream-800",
};

const badgeBase =
  "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold whitespace-nowrap";

type BadgeProps = {
  children: ReactNode;
  tone?: Tone;
  icon?: LucideIcon;
  className?: string;
};

/** A small status label. Meaning is never carried by colour alone: icon + words too. */
export function Badge({ children, tone = "neutral", icon: Icon, className }: BadgeProps) {
  return (
    <span className={cx(badgeBase, toneClasses[tone], className)}>
      {Icon && <Icon aria-hidden="true" className="size-3.5 shrink-0" />}
      {children}
    </span>
  );
}

export function OrderStatusBadge({ status }: { status: OrderStatus }) {
  const meta = orderStatusMeta[status];
  return (
    <Badge tone={meta.tone} icon={meta.icon}>
      {meta.label}
    </Badge>
  );
}

export function PaymentStatusBadge({ status }: { status: PaymentStatus }) {
  const meta = paymentStatusMeta[status];
  return (
    <Badge tone={meta.tone} icon={meta.icon}>
      {meta.label}
    </Badge>
  );
}

/** Marks placeholder data. Striped so it cannot be mistaken for a real status. */
export function DemoBadge({ children = "DEMO" }: { children?: ReactNode }) {
  return (
    <span className={cx(badgeBase, "demo-stripes tracking-wide text-demo-ink")}>{children}</span>
  );
}

/** Marks anything payment-related that moves no real money. */
export function SimulatedBadge({ children = "SIMULATED" }: { children?: ReactNode }) {
  return (
    <span className={cx(badgeBase, "bg-simulated-soft tracking-wide text-simulated-ink")}>
      <FlaskConical aria-hidden="true" className="size-3.5 shrink-0" />
      {children}
    </span>
  );
}

/**
 * The Indian food marker: a square outline with a dot, green for vegetarian
 * and red for non-vegetarian. The words are always available to screen readers.
 */
export function FoodMark({ veg, showLabel = false }: { veg: boolean; showLabel?: boolean }) {
  const label = veg ? "Vegetarian" : "Non-vegetarian";
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-bold text-ink">
      <span
        role="img"
        aria-label={label}
        className={cx(
          "inline-flex size-4.5 shrink-0 items-center justify-center rounded-sm border-2 bg-surface",
          veg ? "border-veg" : "border-nonveg",
        )}
      >
        <span className={cx("size-2 rounded-full", veg ? "bg-veg" : "bg-nonveg")} />
      </span>
      {showLabel && <span aria-hidden="true">{label}</span>}
    </span>
  );
}
