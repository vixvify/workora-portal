import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { Promotion } from "../promotion";

export function PromotionCard({
  promotion,
}: Readonly<{ promotion: Promotion }>) {
  return (
    <article className="flex h-full flex-col border-y border-line bg-surface px-5 py-6 sm:px-7">
      <p className="mb-4 w-fit bg-accent px-2 py-1 text-base font-semibold text-brand">
        {promotion.offer}
      </p>
      <h2 className="text-2xl font-medium text-brand">{promotion.title}</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        {promotion.description}
      </p>
      <ul className="my-5 grid gap-2 border-t border-line pt-4 text-sm text-muted">
        {promotion.terms.map((term) => (
          <li key={term} className="flex items-start gap-2">
            <Icon name="check" className="mt-0.5 shrink-0 text-brand" />
            {term}
          </li>
        ))}
      </ul>
      <Button
        href={AppRoutes.contact}
        variant="outline"
        size="small"
        className="mt-auto self-start"
      >
        สอบถามโปรโมชั่น
      </Button>
    </article>
  );
}
