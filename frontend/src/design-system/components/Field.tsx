import { CircleAlert } from "lucide-react";
import type { ReactNode } from "react";

export type FieldProps = {
  label: string;
  /** Extra guidance shown under the field. */
  helper?: string;
  /** When set, the field is marked invalid and this message replaces the helper. */
  error?: string;
  /** Hide the label visually but keep it for screen readers. */
  hideLabel?: boolean;
};

/**
 * The shared frame around every form control: label on top, the control,
 * then either an error message or helper text.
 */
export function FieldFrame({
  id,
  label,
  helper,
  error,
  hideLabel,
  required,
  children,
}: FieldProps & { id: string; required?: boolean; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className={hideLabel ? "sr-only" : "text-sm font-medium text-ink"}>
        {label}
        {required && (
          <span aria-hidden="true" className="text-danger">
            {" "}
            *
          </span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm font-medium text-danger">
          <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
          {error}
        </p>
      ) : (
        helper && (
          <p id={`${id}-helper`} className="text-sm text-ink-muted">
            {helper}
          </p>
        )
      )}
    </div>
  );
}
