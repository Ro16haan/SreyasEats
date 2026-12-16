import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

/**
 * A grey-cream placeholder block shown while content loads, so the page does
 * not jump when the real content arrives. Size it with classes, e.g. "h-4 w-32".
 */
export function Skeleton({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cx("block animate-pulse rounded-input bg-cream-200", className)}
    />
  );
}

/** The loading shape of a vertical FoodCard. */
export function FoodCardSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden rounded-card border border-edge bg-surface shadow-soft-sm"
    >
      <Skeleton className="aspect-4/3 w-full rounded-none" />
      <div className="flex flex-col gap-3 p-4">
        <Skeleton className="h-5 w-3/4" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-1/2" />
        <div className="flex items-center justify-between pt-2">
          <Skeleton className="h-6 w-20" />
          <Skeleton className="h-11 w-24 rounded-button" />
        </div>
      </div>
    </div>
  );
}

/**
 * Wrap a group of skeletons in this so screen readers hear one message
 * ("Loading menu") instead of silence.
 */
export function LoadingRegion({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div role="status" aria-busy="true">
      <span className="sr-only">{label}</span>
      {children}
    </div>
  );
}
