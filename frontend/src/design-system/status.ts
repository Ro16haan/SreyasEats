import {
  BadgeCheck,
  Ban,
  BellRing,
  Bike,
  ChefHat,
  CircleCheck,
  CircleSlash,
  CircleX,
  Clock,
  Hourglass,
  Minus,
  PackageCheck,
  RotateCcw,
  Send,
  ThumbsUp,
  TimerOff,
  TriangleAlert,
  Undo2,
  UserX,
  Wallet,
  type LucideIcon,
} from "lucide-react";

/**
 * Order and payment statuses, exactly as approved in Phase 0 (Revision 3)
 * and defined as database enums in Phase 1. The words shown to people,
 * the colour tone and the icon for each status live here, in one place.
 */

export type Tone = "info" | "success" | "warning" | "danger" | "neutral";

export type StatusMeta = { label: string; tone: Tone; icon: LucideIcon };

export const ORDER_STATUSES = [
  "AWAITING_PAYMENT",
  "PAYMENT_EXPIRED",
  "PLACED",
  "ACCEPTED",
  "REJECTED",
  "EXPIRED",
  "CANCELLED",
  "PREPARING",
  "READY",
  "COLLECTED",
  "NO_SHOW",
  "OUT_FOR_DELIVERY",
  "DELIVERED",
  "DELIVERY_FAILED",
] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export const orderStatusMeta: Record<OrderStatus, StatusMeta> = {
  AWAITING_PAYMENT: { label: "Awaiting payment", tone: "warning", icon: Clock },
  PAYMENT_EXPIRED: { label: "Payment expired", tone: "neutral", icon: TimerOff },
  PLACED: { label: "Placed", tone: "info", icon: Send },
  ACCEPTED: { label: "Accepted", tone: "info", icon: ThumbsUp },
  REJECTED: { label: "Rejected", tone: "danger", icon: CircleX },
  EXPIRED: { label: "Expired", tone: "neutral", icon: TimerOff },
  CANCELLED: { label: "Cancelled", tone: "neutral", icon: Ban },
  PREPARING: { label: "Preparing", tone: "info", icon: ChefHat },
  READY: { label: "Ready", tone: "success", icon: BellRing },
  COLLECTED: { label: "Collected", tone: "success", icon: PackageCheck },
  NO_SHOW: { label: "No-show", tone: "danger", icon: UserX },
  OUT_FOR_DELIVERY: { label: "Out for delivery", tone: "info", icon: Bike },
  DELIVERED: { label: "Delivered", tone: "success", icon: CircleCheck },
  DELIVERY_FAILED: { label: "Delivery failed", tone: "warning", icon: TriangleAlert },
};

export const PAYMENT_STATUSES = [
  "PENDING",
  "FAILED",
  "EXPIRED",
  "PAID",
  "UNPAID",
  "REFUND_PENDING",
  "REFUNDED",
  "PARTIALLY_REFUNDED",
  "REFUND_FAILED",
  "WAIVED",
  "NOT_DUE",
] as const;

export type PaymentStatus = (typeof PAYMENT_STATUSES)[number];

export const paymentStatusMeta: Record<PaymentStatus, StatusMeta> = {
  PENDING: { label: "Payment pending", tone: "warning", icon: Hourglass },
  FAILED: { label: "Payment failed", tone: "danger", icon: CircleX },
  EXPIRED: { label: "Payment expired", tone: "neutral", icon: TimerOff },
  PAID: { label: "Paid", tone: "success", icon: BadgeCheck },
  UNPAID: { label: "Payment due", tone: "warning", icon: Wallet },
  REFUND_PENDING: { label: "Refund pending", tone: "info", icon: RotateCcw },
  REFUNDED: { label: "Refunded", tone: "success", icon: Undo2 },
  PARTIALLY_REFUNDED: { label: "Partly refunded", tone: "info", icon: Undo2 },
  REFUND_FAILED: { label: "Refund failed", tone: "danger", icon: TriangleAlert },
  WAIVED: { label: "Waived", tone: "neutral", icon: CircleSlash },
  NOT_DUE: { label: "Not due", tone: "neutral", icon: Minus },
};
