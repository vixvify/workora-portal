import Link from "next/link";
import { Icon } from "@/shared/components/ui/icon";
import { MediaImage } from "@/shared/components/ui/media-image";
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
    <article className="surface-panel group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-md">
      <div className="relative aspect-[16/10] bg-line">
        <MediaImage
          src={space.image}
          alt={space.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
        />
        <span className="absolute top-3 left-3 rounded-full bg-surface/92 px-3 py-1 text-xs font-semibold text-brand shadow-xs backdrop-blur-xs">
          {spaceTypes[space.type].label}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{space.name}</h3>
        <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1.5 text-sm text-muted">
          {branchName && (
            <span className="inline-flex items-center gap-1.5">
              <Icon name="location" className="text-brand" />
              {branchName}
            </span>
          )}
          <span className="inline-flex items-center gap-1.5">
            <Icon name="people" />
            รองรับ {formatNumber(space.capacity)} คน
          </span>
        </div>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <p className="text-xs text-muted">
            <strong className="text-lg font-bold text-brand">
              ฿{formatNumber(space.hourlyPrice)}
            </strong>{" "}
            / ชั่วโมง
          </p>
          <Link
            href={href}
            aria-label={`ดูรายละเอียด ${space.name}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/8"
          >
            ดูรายละเอียด <Icon name="arrow" className="text-sm" />
          </Link>
        </div>
      </div>
    </article>
  );
}
