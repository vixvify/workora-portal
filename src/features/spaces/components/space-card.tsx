import Link from "next/link";
import { Icon } from "@/shared/components/ui/icon";
import { MediaImage } from "@/shared/components/ui/media-image";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import { spaceTypes, type Space } from "../space";

type SpaceCardProps = {
  space: Space;
  branchName?: string;
  date?: string;
};

export function SpaceCard({ space, branchName, date }: SpaceCardProps) {
  return (
    <article>
      <Link
        href={AppRoutes.space(space.id, date)}
        aria-label={`ดูรายละเอียด ${space.name}`}
        className="group flex h-full flex-col border-b border-line transition-colors hover:border-brand"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-wash">
          <MediaImage
            src={space.image}
            alt={space.imageAlt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
          />
        </div>
        <div className="flex flex-1 flex-col pt-4 pb-3">
          <p className="text-xs font-medium text-muted">
            {spaceTypes[space.type].label}
          </p>
          <h3 className="mt-1 text-xl leading-tight font-medium text-brand group-hover:underline group-hover:underline-offset-4">
            {space.name}
          </h3>
          <p className="mt-1.5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
            {branchName && (
              <>
                <span>{branchName}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{formatNumber(space.capacity)} คน</span>
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 pt-4 text-brand">
            <p className="text-sm text-muted">
              <strong className="text-lg font-semibold text-brand">
                ฿{formatNumber(space.hourlyPrice)}
              </strong>{" "}
              / ชม.
            </p>
            <Icon name="arrow" className="text-xl" />
          </div>
        </div>
      </Link>
    </article>
  );
}
