import { DialogBase, type DialogProps } from "./Dialog";

/**
 * For decisions and short forms. Responsive: a centred card on tablets and
 * desktops, and a sheet that slides up from the bottom on phones, where the
 * buttons are easier to reach with a thumb.
 */
export function Modal(props: DialogProps) {
  return <DialogBase {...props} presentation="modal" />;
}
