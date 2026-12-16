import { ChevronDown } from "lucide-react";
import { useId, type SelectHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { FieldFrame, type FieldProps } from "./Field";
import { controlClasses, describedBy } from "./fieldShared";

export type SelectOption = { value: string; label: string; disabled?: boolean };

type SelectProps = Omit<SelectHTMLAttributes<HTMLSelectElement>, "children"> &
  FieldProps & {
    options: SelectOption[];
    /** Shown as the first, empty choice. */
    placeholder?: string;
  };

/**
 * A native <select>: on phones it opens the system picker, which is the most
 * accessible and familiar choice for slots and staffroom locations.
 */
export function Select({
  label,
  helper,
  error,
  hideLabel,
  options,
  placeholder,
  id,
  className,
  ...rest
}: SelectProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldFrame
      id={fieldId}
      label={label}
      helper={helper}
      error={error}
      hideLabel={hideLabel}
      required={rest.required}
    >
      <div className="relative">
        <select
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fieldId, helper, error)}
          className={cx(controlClasses, "appearance-none pr-10", className)}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((option) => (
            <option key={option.value} value={option.value} disabled={option.disabled}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 right-3 size-5 -translate-y-1/2 text-ink-muted"
        />
      </div>
    </FieldFrame>
  );
}
