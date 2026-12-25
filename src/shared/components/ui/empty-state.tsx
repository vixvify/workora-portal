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
      className="flex flex-col items-start border-y border-line bg-wash/60 px-5 py-8 sm:px-7"
    >
      <div
        className="mb-3 grid size-9 place-items-center rounded-sm bg-accent text-lg text-brand"
        aria-hidden="true"
      >
        {icon ?? <Icon name="booking" />}
      </div>
      <h2 className="text-xl font-medium text-brand">{title}</h2>
      {description && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-5">{action}</div>}
    </section>
  );
}
