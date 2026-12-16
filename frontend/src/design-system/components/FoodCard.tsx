import { Clock, Plus, Store } from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useId, useRef } from "react";
import { cx } from "../../lib/cx";
import { formatPaise } from "../../lib/money";
import type { MenuItem } from "../../types/menu";
import { duration, easeStandard } from "../motion";
import { DemoBadge, FoodMark } from "./Badge";
import { Button } from "./Button";
import { FoodIllustration } from "./FoodIllustration";
import { QuantityStepper } from "./QuantityStepper";

type FoodCardProps = {
  item: MenuItem;
  /** How many of this item are in the cart. 0 shows the Add button. */
  quantity: number;
  onQuantityChange: (quantity: number) => void;
  /** Per-item limit (Phase 0 setting order.max_item_quantity, demo default 5). */
  maxQuantity?: number;
  /** vertical = picture on top (grids). horizontal = compact row (phone lists). */
  layout?: "vertical" | "horizontal";
};

/**
 * The food card: the centrepiece of the student menu.
 * States: available, in cart (quantity stepper), at the limit, and sold out
 * (greyed out but still visible, as Phase 0 requires).
 */
export function FoodCard({
  item,
  quantity,
  onQuantityChange,
  maxQuantity = 5,
  layout = "vertical",
}: FoodCardProps) {
  const headingId = useId();
  const soldOut = !item.isAvailable;
  const vertical = layout === "vertical";

  /*
   * Keyboard focus: pressing Add swaps the button for the stepper, and removing
   * the last one swaps it back. Without this, focus would be lost on each swap.
   */
  const addRef = useRef<HTMLButtonElement>(null);
  const increaseRef = useRef<HTMLButtonElement>(null);
  const focusAfterChange = useRef<"stepper" | "add" | null>(null);

  useEffect(() => {
    if (focusAfterChange.current === "stepper") increaseRef.current?.focus();
    if (focusAfterChange.current === "add") addRef.current?.focus();
    focusAfterChange.current = null;
  }, [quantity]);

  function changeQuantity(next: number) {
    if (quantity === 0 && next > 0) focusAfterChange.current = "stepper";
    if (quantity > 0 && next === 0) focusAfterChange.current = "add";
    onQuantityChange(next);
  }

  return (
    <motion.article
      aria-labelledby={headingId}
      whileHover={soldOut ? undefined : { y: -4 }}
      transition={{ duration: duration.base, ease: easeStandard }}
      className={cx(
        "flex h-full overflow-hidden rounded-card border border-edge bg-surface shadow-soft-sm",
        "transition-shadow duration-(--duration-base) ease-standard",
        !soldOut && "hover:shadow-soft-lg",
        vertical ? "flex-col" : "flex-row-reverse",
      )}
    >
      <div
        className={cx(
          "relative shrink-0 overflow-hidden",
          vertical ? "aspect-4/3 w-full" : "m-3 ml-0 size-28 self-center rounded-2xl sm:size-32",
        )}
      >
        <FoodIllustration
          kind={item.illustration}
          className={cx("size-full", soldOut && "opacity-50 grayscale")}
        />
        {item.isDemo && (
          <span className="absolute top-2 left-2">
            <DemoBadge>{vertical ? "DEMO image" : "DEMO"}</DemoBadge>
          </span>
        )}
        {soldOut && (
          <span className="absolute inset-0 flex items-center justify-center bg-cream-100/50">
            <span className="rounded-full bg-surface px-3 py-1 text-sm font-bold text-ink shadow-soft-sm">
              Sold out
            </span>
          </span>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
        <div className="flex items-start gap-2">
          <span className="mt-0.5">
            <FoodMark veg={item.isVeg} />
          </span>
          <h3
            id={headingId}
            className={cx("leading-snug font-bold", soldOut ? "text-ink-muted" : "text-ink")}
          >
            {item.name}
          </h3>
        </div>

        <p className="line-clamp-2 text-sm text-ink-muted">{item.description}</p>

        <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-medium text-ink-muted">
          <li className="inline-flex items-center gap-1">
            <Clock aria-hidden="true" className="size-3.5" />
            About {item.prepMinutes} min
          </li>
          {item.pickupOnly && (
            <li className="inline-flex items-center gap-1">
              <Store aria-hidden="true" className="size-3.5" />
              Pickup only
            </li>
          )}
        </ul>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-3 gap-y-2 pt-2">
          <p
            className={cx(
              "text-lg font-bold tabular-nums",
              soldOut ? "text-ink-muted" : "text-brand-navy",
            )}
          >
            {formatPaise(item.pricePaise)}
          </p>

          {soldOut ? (
            <Button variant="secondary" disabled>
              Sold out
            </Button>
          ) : quantity === 0 ? (
            <Button
              ref={addRef}
              icon={Plus}
              aria-label={`Add ${item.name} to cart`}
              onClick={() => changeQuantity(1)}
            >
              Add
            </Button>
          ) : (
            <QuantityStepper
              itemName={item.name}
              quantity={quantity}
              max={maxQuantity}
              onChange={changeQuantity}
              increaseRef={increaseRef}
            />
          )}
        </div>

        {quantity >= maxQuantity && !soldOut && (
          <p className="text-xs font-medium text-ink-muted">
            Limit of {maxQuantity} per order reached.
          </p>
        )}
      </div>
    </motion.article>
  );
}
