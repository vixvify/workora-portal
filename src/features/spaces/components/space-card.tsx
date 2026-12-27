import Chip from "@mui/material/Chip";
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
        className="group catalog-card"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-wash">
          <MediaImage
            src={space.image}
            alt={space.imageAlt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
          />
          <Chip
            className="absolute top-4 left-4 bg-white/95 text-xs font-medium text-brand-deep shadow-sm"
            icon={
              <Icon name={spaceTypes[space.type].icon} className="text-base" />
            }
            label={spaceTypes[space.type].label}
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          <h3 className="text-[1.4rem] leading-tight font-semibold text-ink group-hover:text-brand">
            {space.name}
          </h3>
          <p className="mt-2 mb-5 flex flex-wrap items-center gap-x-2 text-sm text-muted">
            {branchName && (
              <>
                <Icon name="location" className="text-base" />
                <span>{branchName}</span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <Icon name="people" className="text-base" />
            <span>{formatNumber(space.capacity)} คน</span>
          </p>
          <div className="mt-auto flex items-center justify-between gap-3 border-t border-line pt-4 text-brand">
            <p className="text-sm text-muted">
              <strong className="text-xl font-semibold text-brand">
                ฿{formatNumber(space.hourlyPrice)}
              </strong>{" "}
              / ชม.
            </p>
            <span className="round-link">
              <Icon name="arrow" className="-rotate-45" />
            </span>
          </div>
        </div>
      </Link>
    </article>
  );
}
