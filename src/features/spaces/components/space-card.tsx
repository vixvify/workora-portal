import Link from "next/link";
import { MediaImage } from "@/shared/components/ui/media-image";
import { Icon } from "@/shared/components/ui/icon";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import { spaceTypes, type Space } from "../space";

export function SpaceCard({
  space,
  branchName,
  date,
}: Readonly<{ space: Space; branchName?: string; date?: string }>) {
  const href = date
    ? `${AppRoutes.space(space.id)}?date=${encodeURIComponent(date)}`
    : AppRoutes.space(space.id);

  return (
    <article className="surface-panel group flex h-full flex-col overflow-hidden transition-shadow hover:shadow-md">
      <div className="relative aspect-[16/10] bg-line">
        <MediaImage
          src={space.image}
          alt={space.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.04]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-surface px-3 py-1.5 text-xs font-bold text-brand">
          {spaceTypes[space.type].label}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-xl font-bold">{space.name}</h3>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted">
          {branchName && (
            <span className="inline-flex items-center gap-1.5">
              <Icon name="location" />
              {branchName}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Icon name="people" />
            {space.capacity} คน
          </span>
        </div>
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-sm text-muted">
            <strong className="text-lg text-brand">
              ฿{formatNumber(space.hourlyPrice)}
            </strong>{" "}
            / ชม.
          </p>
          <Link
            href={href}
            aria-label={`ดูรายละเอียด ${space.name}`}
            className="inline-flex min-h-9 items-center gap-1 text-sm font-bold text-brand hover:underline"
          >
            ดูรายละเอียด <Icon name="arrow" />
          </Link>
        </div>
      </div>
    </article>
  );
}
