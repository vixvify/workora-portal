import Link from "next/link";
import { Icon } from "@/shared/components/ui/icon";
import { MediaImage } from "@/shared/components/ui/media-image";
import { formatHour } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { Branch } from "../branch";

type BranchCardProps = { branch: Branch };

export function BranchCard({ branch }: BranchCardProps) {
  return (
    <article>
      <Link
        href={AppRoutes.branch(branch.id)}
        aria-label={`ดูรายละเอียด ${branch.name}`}
        className="group catalog-card"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-wash">
          <MediaImage
            src={branch.image}
            alt={branch.imageAlt}
            fill
            sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
            className="object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-[1.035]"
          />
        </div>
        <div className="flex flex-1 flex-col p-5">
          {branch.district && (
            <p className="flex items-center gap-1 text-sm font-medium text-brand"><Icon name="location" /> {branch.district}</p>
          )}
          <h3 className="mt-2 text-[1.4rem] leading-tight font-semibold text-ink group-hover:text-brand">
            {branch.name}
          </h3>
          {branch.transit && (
            <p className="mt-1.5 mb-3 text-sm text-muted">{branch.transit}</p>
          )}
          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
            <p className="flex items-center gap-2 text-sm text-muted">
              <Icon name="clock" className="text-lg" />{formatHour(branch.openHour)}–{formatHour(branch.closeHour)} น.
            </p>
            <span className="round-link"><Icon name="arrow" className="-rotate-45" /></span>
          </div>
        </div>
      </Link>
    </article>
  );
}
