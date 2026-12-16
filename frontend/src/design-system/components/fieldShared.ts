/** Classes and helpers shared by Input, Select and SearchField. */

export const controlClasses =
  "min-h-11 w-full rounded-input border border-edge-strong bg-surface px-3 text-base text-ink " +
  "placeholder:text-ink-muted transition-colors duration-(--duration-fast) ease-standard " +
  "enabled:hover:border-cream-700 " +
  "aria-invalid:border-danger aria-invalid:shadow-[inset_0_0_0_1px_var(--color-danger)] " +
  "disabled:cursor-not-allowed disabled:border-edge disabled:bg-cream-100 disabled:text-ink-muted";

/** Ids that tie a control to its helper or error text for screen readers. */
export function describedBy(id: string, helper?: string, error?: string): string | undefined {
  if (error) return `${id}-error`;
  if (helper) return `${id}-helper`;
  return undefined;
}
