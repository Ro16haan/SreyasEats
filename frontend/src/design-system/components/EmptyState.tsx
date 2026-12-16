import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

type EmptyStateProps = {
  icon: LucideIcon;
  title: string;
  description: string;
  /** Usually one Button that helps the person move on. */
  action?: ReactNode;
};

/** A friendly message for lists with nothing in them yet. */
export function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center gap-3 rounded-card border border-dashed border-edge-strong bg-surface px-6 py-10 text-center">
      <span className="flex size-16 items-center justify-center rounded-full bg-cream-100 text-brand-royal">
        <Icon aria-hidden="true" className="size-8" />
      </span>
      <h3 className="text-lg font-bold text-brand-navy">{title}</h3>
      <p className="max-w-sm text-ink-muted">{description}</p>
      {action && <div className="pt-2">{action}</div>}
    </div>
  );
}
