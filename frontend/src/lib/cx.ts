/** Joins class names, skipping anything falsy. Example: cx("a", isOn && "b") */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
