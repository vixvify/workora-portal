import Chip from "@mui/material/Chip";
import Image from "next/image";
import { Button } from "@/shared/components/ui/button";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { Promotion } from "../promotion";

export function PromotionCard({
  promotion,
}: Readonly<{ promotion: Promotion }>) {
  return (
    <article className="surface-panel grid overflow-hidden md:grid-cols-[.85fr_1.15fr]">
      <div className="relative min-h-52">
        <Image
          src="/images/workora/lounge.webp"
          alt=""
          fill
          sizes="(min-width: 768px) 42vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="p-6 sm:p-9">
        <Chip
          label={promotion.offer}
          className="mb-4 h-auto w-fit max-w-full bg-accent py-1 text-base font-semibold text-brand [&_.MuiChip-label]:whitespace-normal"
        />
        <h2 className="text-3xl font-semibold text-ink">{promotion.title}</h2>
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
      </div>
    </article>
  );
}
