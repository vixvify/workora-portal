import type { ReactNode } from "react";
import { Icon } from "@/shared/components/ui/icon";

type EmptyStateProps = {
  title: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
};

export function EmptyState({
  title,
  description,
  icon,
  action,
}: EmptyStateProps) {
  return (
    <section
      role="status"
      className="flex flex-col items-center rounded-2xl border border-dashed border-line bg-surface px-6 py-12 text-center"
    >
      <div
        className="mb-4 grid size-12 place-items-center rounded-full bg-brand/8 text-2xl text-brand"
        aria-hidden="true"
      >
        {icon ?? <Icon name="booking" />}
      </div>
      <h2 className="text-lg font-bold text-ink">{title}</h2>
      {description && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </section>
  );
}
