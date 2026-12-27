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
      className="surface-panel flex flex-col items-center px-5 py-12 text-center sm:px-7"
    >
      <div
        className="feature-icon mb-4"
        aria-hidden="true"
      >
        {icon ?? <Icon name="booking" />}
      </div>
      <h2 className="text-xl font-semibold text-ink">{title}</h2>
      {description && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </section>
  );
}
