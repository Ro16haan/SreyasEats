import { ShoppingBag } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { formatPaise } from "../../lib/money";
import { spring } from "../motion";
import { Button } from "./Button";

type CartPreviewBarProps = {
  itemCount: number;
  totalPaise: number;
  onViewCart: () => void;
};

/**
 * The floating glass bar that previews the cart while a student browses the menu.
 * It slides in when the first item is added and announces changes to screen readers.
 */
export function CartPreviewBar({ itemCount, totalPaise, onViewCart }: CartPreviewBarProps) {
  return (
    <AnimatePresence>
      {itemCount > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 48 }}
          transition={spring}
          className="glass flex items-center justify-between gap-3 rounded-sheet py-2 pr-2 pl-4 shadow-soft-lg"
        >
          <p role="status" className="flex min-w-0 items-center gap-2 font-bold text-brand-navy">
            <ShoppingBag aria-hidden="true" className="size-5 shrink-0" />
            <span className="truncate tabular-nums">
              {itemCount} {itemCount === 1 ? "item" : "items"} · {formatPaise(totalPaise)}
            </span>
          </p>
          <Button onClick={onViewCart}>View cart</Button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
