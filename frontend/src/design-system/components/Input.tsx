import { useId, type InputHTMLAttributes } from "react";
import { cx } from "../../lib/cx";
import { FieldFrame, type FieldProps } from "./Field";
import { controlClasses, describedBy } from "./fieldShared";

type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldProps;

export function Input({ label, helper, error, hideLabel, id, className, ...rest }: InputProps) {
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
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy(fieldId, helper, error)}
        className={cx(controlClasses, className)}
        {...rest}
      />
    </FieldFrame>
  );
}
