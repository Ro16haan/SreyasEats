import { LoaderCircle, type LucideIcon } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode, Ref } from "react";
import { cx } from "../../lib/cx";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "md" | "lg";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children"> & {
  children: ReactNode;
  /** primary = the one main action on a screen (gold). */
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Shows a spinner and blocks clicks while work is in progress. */
  loading?: boolean;
  icon?: LucideIcon;
  fullWidth?: boolean;
  /** Lets a parent move keyboard focus to this button. */
  ref?: Ref<HTMLButtonElement>;
};

const variantClasses: Record<ButtonVariant, string> = {
  primary: "bg-brand-gold text-brand-ink shadow-soft-sm enabled:hover:bg-brand-gold-strong",
  secondary: "border-2 border-brand-royal bg-surface text-brand-royal enabled:hover:bg-info-soft",
  ghost: "text-brand-royal enabled:hover:bg-cream-200",
  danger: "bg-danger text-white shadow-soft-sm enabled:hover:bg-danger-strong",
};

/* min-h-11 = 44px, the minimum comfortable tap target. */
const sizeClasses: Record<ButtonSize, string> = {
  md: "min-h-11 px-5 text-base",
  lg: "min-h-13 px-6 text-lg",
};

export function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  icon: Icon,
  fullWidth = false,
  type = "button",
  disabled,
  className,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cx(
        "inline-flex items-center justify-center gap-2 rounded-button font-bold",
        "transition-[background-color,box-shadow,translate] duration-(--duration-fast) ease-standard",
        "enabled:cursor-pointer enabled:active:translate-y-px",
        loading ? "cursor-progress" : "disabled:cursor-not-allowed disabled:opacity-50",
        variantClasses[variant],
        sizeClasses[size],
        fullWidth && "w-full",
        className,
      )}
      {...rest}
    >
      {loading ? (
        <LoaderCircle aria-hidden="true" className="size-5 animate-spin" />
      ) : (
        Icon && <Icon aria-hidden="true" className="size-5" />
      )}
      {children}
    </button>
  );
}
