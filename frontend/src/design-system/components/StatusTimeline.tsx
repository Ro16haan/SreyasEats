import { Check, TriangleAlert, X } from "lucide-react";
import { cx } from "../../lib/cx";
import type { OrderStatus } from "../status";
import { buildTimeline, type Fulfilment, type TimelineStepState } from "../timeline";

type StatusTimelineProps = {
  fulfilment: Fulfilment;
  status: OrderStatus;
  /** Adds a completed "Payment" step for orders paid online. */
  paidOnline?: boolean;
};

const dotClasses: Record<TimelineStepState, string> = {
  done: "bg-success text-white",
  current: "bg-brand-royal text-white",
  upcoming: "border-2 border-edge-strong bg-surface",
  attention: "bg-warning text-white",
  problem: "bg-danger text-white",
};

/* Read out before each step, so the state never depends on colour or icons. */
const stateWords: Record<TimelineStepState, string> = {
  done: "Done: ",
  current: "Now: ",
  upcoming: "Next: ",
  attention: "Needs your attention: ",
  problem: "Stopped: ",
};

/** The order-tracking timeline for pickup and delivery orders. */
export function StatusTimeline({ fulfilment, status, paidOnline }: StatusTimelineProps) {
  const steps = buildTimeline(fulfilment, status, { paidOnline });

  return (
    <ol className="flex flex-col">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        const emphasised = step.state === "current" || step.state === "attention";
        return (
          <li
            key={step.key}
            aria-current={step.state === "current" ? "step" : undefined}
            className="relative flex gap-3 pb-6 last:pb-0"
          >
            {!isLast && (
              <span
                aria-hidden="true"
                className={cx(
                  "absolute top-7 bottom-0 left-3.5 w-0.5 -translate-x-1/2",
                  step.state === "done" ? "bg-success" : "bg-edge",
                )}
              />
            )}

            <span
              aria-hidden="true"
              className={cx(
                "relative z-1 flex size-7 shrink-0 items-center justify-center rounded-full",
                dotClasses[step.state],
              )}
            >
              {step.state === "current" && (
                <span className="absolute inset-0 animate-pulse-ring rounded-full bg-brand-royal" />
              )}
              {step.state === "done" && <Check className="size-4" strokeWidth={3} />}
              {step.state === "current" && (
                <span className="relative size-2.5 rounded-full bg-white" />
              )}
              {step.state === "attention" && <TriangleAlert className="size-4" />}
              {step.state === "problem" && <X className="size-4" strokeWidth={3} />}
            </span>

            <div className="min-w-0 pt-0.5">
              <p
                className={cx(
                  "leading-snug",
                  emphasised && "font-bold text-brand-navy",
                  step.state === "done" && "font-medium text-ink",
                  step.state === "problem" && "font-bold text-danger",
                  step.state === "upcoming" && "text-ink-muted",
                )}
              >
                <span className="sr-only">{stateWords[step.state]}</span>
                {step.label}
              </p>
              {step.detail && <p className="mt-0.5 text-sm text-ink-muted">{step.detail}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
