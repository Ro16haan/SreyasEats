import { Search, X } from "lucide-react";
import { useId, type InputHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { FieldFrame, type FieldProps } from "./Field";
import { controlClasses, describedBy } from "./fieldShared";

type SearchFieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "type" | "value" | "onChange"> &
  FieldProps & {
    value: string;
    onValueChange: (value: string) => void;
  };

/** A search box with a magnifier icon and a clear button once text is typed. */
export function SearchField({
  label,
  helper,
  error,
  hideLabel = true,
  value,
  onValueChange,
  id,
  className,
  disabled,
  ...rest
}: SearchFieldProps) {
  const generatedId = useId();
  const fieldId = id ?? generatedId;

  return (
    <FieldFrame id={fieldId} label={label} helper={helper} error={error} hideLabel={hideLabel}>
      <div className="relative">
        <Search
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-3 size-5 -translate-y-1/2 text-ink-muted"
        />
        <input
          id={fieldId}
          type="search"
          value={value}
          disabled={disabled}
          onChange={(event) => onValueChange(event.target.value)}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(fieldId, helper, error)}
          className={cx(
            controlClasses,
            "rounded-full pr-11 pl-10 [&::-webkit-search-cancel-button]:appearance-none",
            className,
          )}
          {...rest}
        />
        {value !== "" && !disabled && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onValueChange("")}
            className="absolute top-0 right-0 flex size-11 cursor-pointer items-center justify-center rounded-full text-ink-muted hover:text-ink"
          >
            <X aria-hidden="true" className="size-5" />
          </button>
        )}
      </div>
    </FieldFrame>
  );
}
