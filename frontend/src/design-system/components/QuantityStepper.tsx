import { Minus, Plus } from "lucide-react";
import { motion } from "motion/react";
import type { Ref } from "react";
import { cx } from "../../lib/cx";
import { duration, easeStandard } from "../motion";

type QuantityStepperProps = {
  /** Used in the button labels, for example "Add one more Masala Dosa". */
  itemName: string;
  quantity: number;
  max: number;
  onChange: (quantity: number) => void;
  increaseRef?: Ref<HTMLButtonElement>;
};

const stepButton =
  "flex size-11 cursor-pointer items-center justify-center rounded-button " +
  "transition-colors duration-(--duration-fast) ease-standard hover:bg-brand-gold-strong";

/** The − 2 + control shown on a food card once the item is in the cart. */
export function QuantityStepper({
  itemName,
  quantity,
  max,
  onChange,
  increaseRef,
}: QuantityStepperProps) {
  const atMax = quantity >= max;

  return (
    <div
      role="group"
      aria-label={`Quantity of ${itemName}`}
      className="inline-flex items-center rounded-button bg-brand-gold text-brand-ink shadow-soft-sm"
    >
      <button
        type="button"
        aria-label={quantity === 1 ? `Remove ${itemName} from cart` : `Remove one ${itemName}`}
        onClick={() => onChange(quantity - 1)}
        className={stepButton}
      >
        <Minus aria-hidden="true" className="size-5" />
      </button>

      <span aria-live="polite" className="min-w-7 text-center font-bold tabular-nums">
        <motion.span
          key={quantity}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: duration.fast, ease: easeStandard }}
          className="inline-block"
        >
          {quantity}
        </motion.span>
        <span className="sr-only"> in cart</span>
      </span>

      {/* aria-disabled (not disabled) at the limit, so keyboard focus is not lost. */}
      <button
        ref={increaseRef}
        type="button"
        aria-label={atMax ? `Limit of ${max} reached for ${itemName}` : `Add one more ${itemName}`}
        aria-disabled={atMax || undefined}
        onClick={() => {
          if (!atMax) onChange(quantity + 1);
        }}
        className={cx(stepButton, atMax && "cursor-not-allowed opacity-40 hover:bg-transparent")}
      >
        <Plus aria-hidden="true" className="size-5" />
      </button>
    </div>
  );
}
