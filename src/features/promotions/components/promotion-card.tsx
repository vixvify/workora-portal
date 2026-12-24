import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { Promotion } from "../promotion.schema";

export function PromotionCard({
  promotion,
}: Readonly<{ promotion: Promotion }>) {
  return (
    <article className="surface-panel flex h-full flex-col p-6 transition-shadow hover:shadow-md sm:p-7">
      <p className="mb-4 w-fit rounded-full bg-accent/25 px-3 py-1 text-xs font-bold text-brand-deep">
        {promotion.offer}
      </p>
      <h2 className="text-xl font-bold text-ink">{promotion.title}</h2>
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
