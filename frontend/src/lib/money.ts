/**
 * Money is always stored as whole paise (an integer), matching the backend design.
 * Only convert to rupees when displaying it.
 */
const rupeeFormatter = new Intl.NumberFormat("en-IN", {
  style: "currency",
  currency: "INR",
  minimumFractionDigits: 2,
});

export function formatPaise(paise: number): string {
  if (!Number.isInteger(paise)) {
    throw new Error(`Money must be whole paise, got ${paise}`);
  }
  return rupeeFormatter.format(paise / 100);
}
