import { FlaskConical, TriangleAlert } from "lucide-react";
import type { ReactNode } from "react";

/**
 * Shown on every payment screen until live payments are approved (Phase 0):
 * nobody should ever think real money is moving.
 */
export function SimulatedBanner({
  children = "No real money moves. This payment is a simulation for development and demos.",
}: {
  children?: ReactNode;
}) {
  return (
    <div
      role="note"
      aria-label="Simulated payment notice"
      className="flex items-start gap-3 bg-simulated px-4 py-3 text-white"
    >
      <FlaskConical aria-hidden="true" className="mt-0.5 size-5 shrink-0" />
      <p className="text-sm">
        <strong className="mr-2 tracking-wide">SIMULATED PAYMENT</strong>
        {children}
      </p>
    </div>
  );
}

/**
 * A striped strip across the top of a portal while it shows DEMO data
 * (placeholder menus, prices, outlets and staffroom locations).
 */
export function DemoRibbon({
  children = "Menus, prices and locations are placeholders, not the real canteen's.",
}: {
  children?: ReactNode;
}) {
  return (
    <div
      role="note"
      aria-label="Demo data notice"
      className="demo-stripes flex items-start gap-2 px-4 py-2 text-demo-ink"
    >
      <TriangleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <p className="text-sm">
        <strong className="mr-2 tracking-wide">DEMO DATA</strong>
        {children}
      </p>
    </div>
  );
}
