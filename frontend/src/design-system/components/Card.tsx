import type { ReactNode } from "react";
import { cx } from "../../lib/cx";

type CardProps = {
  children: ReactNode;
  /**
   * plain = solid surface with a soft shadow.
   * glass = frosted, only for content floating above other content.
   * interactive = a whole-card button or link that lifts on hover and press.
   */
  variant?: "plain" | "glass" | "interactive";
  /** interactive only: makes the card a link. */
  href?: string;
  /** interactive only: makes the card a button. */
  onClick?: () => void;
  className?: string;
};

const base = "block rounded-card p-4";
const solid = "border border-edge bg-surface shadow-soft-sm";

export function Card({ children, variant = "plain", href, onClick, className }: CardProps) {
  if (variant === "interactive") {
    const classes = cx(
      base,
      solid,
      "w-full cursor-pointer text-left",
      "transition-[translate,box-shadow] duration-(--duration-base) ease-standard",
      "hover:-translate-y-1 hover:shadow-soft-lg active:translate-y-0 active:shadow-soft-sm",
      className,
    );
    /* A real <a> or <button>, so the card works with a keyboard and screen readers. */
    return href ? (
      <a href={href} className={classes}>
        {children}
      </a>
    ) : (
      <button type="button" onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  return (
    <div className={cx(base, variant === "glass" ? "glass shadow-soft-md" : solid, className)}>
      {children}
    </div>
  );
}
