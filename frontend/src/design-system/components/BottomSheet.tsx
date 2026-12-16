import { DialogBase, type DialogProps } from "./Dialog";

/**
 * For content that belongs to the screen underneath, such as the cart or a
 * slot picker. Always anchored to the bottom: full width on phones, and a
 * centred panel up to 36rem wide on larger screens.
 */
export function BottomSheet(props: DialogProps) {
  return <DialogBase {...props} presentation="sheet" />;
}
