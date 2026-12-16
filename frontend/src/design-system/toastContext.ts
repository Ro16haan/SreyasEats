import { createContext, useContext } from "react";

export type ToastTone = "success" | "error" | "info";

export type ToastInput = {
  tone?: ToastTone;
  title: string;
  description?: string;
};

export type ToastContextValue = { showToast: (toast: ToastInput) => void };

export const ToastContext = createContext<ToastContextValue | null>(null);

/** Call showToast({ title: "Added to cart" }) from any component inside ToastProvider. */
export function useToast(): ToastContextValue {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used inside <ToastProvider>");
  return context;
}
