import type { OrderStatus } from "./status";

/**
 * Turns an order's status into the steps shown on the tracking timeline.
 * Pure logic with no React, so it is easy to test. It follows the approved
 * Phase 0 order lifecycle, including the counter fallback after a failed delivery.
 */

export type Fulfilment = "PICKUP" | "DELIVERY";

export type TimelineStepState = "done" | "current" | "upcoming" | "attention" | "problem";

export type TimelineStep = {
  key: string;
  label: string;
  detail?: string;
  state: TimelineStepState;
};

type StepText = { label: string; detail: string };

const stepText: Record<Fulfilment, Partial<Record<OrderStatus, StepText>>> = {
  PICKUP: {
    PLACED: { label: "Order placed", detail: "Waiting for the canteen to accept." },
    ACCEPTED: { label: "Accepted", detail: "The canteen has your order." },
    PREPARING: { label: "Preparing", detail: "Your food is being cooked." },
    READY: { label: "Ready for pickup", detail: "Show your QR code at the counter." },
    COLLECTED: { label: "Collected", detail: "Enjoy your meal." },
  },
  DELIVERY: {
    PLACED: { label: "Order placed", detail: "Waiting for the canteen to accept." },
    ACCEPTED: { label: "Accepted", detail: "The canteen has your order." },
    PREPARING: { label: "Preparing", detail: "Your food is being cooked." },
    READY: { label: "Ready", detail: "Waiting for the runner." },
    OUT_FOR_DELIVERY: { label: "Out for delivery", detail: "Keep your delivery code ready." },
    DELIVERED: { label: "Delivered", detail: "Enjoy your meal." },
  },
};

const happyPath: Record<Fulfilment, OrderStatus[]> = {
  PICKUP: ["PLACED", "ACCEPTED", "PREPARING", "READY", "COLLECTED"],
  DELIVERY: ["PLACED", "ACCEPTED", "PREPARING", "READY", "OUT_FOR_DELIVERY", "DELIVERED"],
};

const paymentStep: StepText = {
  label: "Payment",
  detail: "Complete your online payment to send the order.",
};

function pathSteps(
  fulfilment: Fulfilment,
  doneCount: number,
  currentIndex: number | null,
): TimelineStep[] {
  return happyPath[fulfilment].map((status, index) => {
    const text = stepText[fulfilment][status]!;
    const state: TimelineStepState =
      index < doneCount ? "done" : index === currentIndex ? "current" : "upcoming";
    return {
      key: status,
      label: text.label,
      detail: state === "upcoming" ? undefined : text.detail,
      state,
    };
  });
}

export function buildTimeline(
  fulfilment: Fulfilment,
  status: OrderStatus,
  options: { paidOnline?: boolean } = {},
): TimelineStep[] {
  const path = happyPath[fulfilment];
  const lastIndex = path.length - 1;
  const paid: TimelineStep = {
    key: "PAYMENT",
    label: "Payment",
    detail: "Paid online.",
    state: "done",
  };
  const withPayment = (steps: TimelineStep[]) => (options.paidOnline ? [paid, ...steps] : steps);
  const done = (upTo: OrderStatus) => pathSteps(fulfilment, path.indexOf(upTo) + 1, null);

  switch (status) {
    case "AWAITING_PAYMENT":
      return [
        { key: "PAYMENT", ...paymentStep, state: "current" },
        ...pathSteps(fulfilment, 0, null),
      ];

    case "PAYMENT_EXPIRED":
      return [
        {
          key: "PAYMENT_EXPIRED",
          label: "Payment not completed",
          detail: "The payment time ran out. Nothing was charged.",
          state: "problem",
        },
      ];

    case "REJECTED":
    case "EXPIRED":
    case "CANCELLED": {
      const closed: Record<typeof status, StepText> = {
        REJECTED: {
          label: "Rejected by the canteen",
          detail: "Online payments are refunded in full.",
        },
        EXPIRED: {
          label: "No response from the canteen",
          detail: "The order was closed. Online payments are refunded in full.",
        },
        CANCELLED: {
          label: "Cancelled",
          detail: "Online payments are refunded in full.",
        },
      };
      return withPayment([
        ...done("PLACED").slice(0, 1),
        { key: status, ...closed[status], state: "problem" },
      ]);
    }

    case "NO_SHOW": {
      const reached = fulfilment === "PICKUP" ? "READY" : "OUT_FOR_DELIVERY";
      return withPayment([
        ...done(reached).slice(0, path.indexOf(reached) + 1),
        {
          key: "NO_SHOW",
          label: "Not collected",
          detail: "The collection time passed.",
          state: "problem",
        },
      ]);
    }

    case "DELIVERY_FAILED":
      return withPayment([
        ...done("OUT_FOR_DELIVERY").slice(0, path.indexOf("OUT_FOR_DELIVERY") + 1),
        {
          key: "DELIVERY_FAILED",
          label: "Delivery not completed",
          detail: "Your food is waiting at the counter. Show your QR code to collect it.",
          state: "attention",
        },
        { key: "COLLECTED", label: "Collected", state: "upcoming" },
      ]);

    default: {
      const index = path.indexOf(status);
      if (index === lastIndex) return withPayment(pathSteps(fulfilment, path.length, null));
      return withPayment(pathSteps(fulfilment, index, index));
    }
  }
}
