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
        className="group flex h-full flex-col border-b border-line transition-colors hover:border-brand"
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
        <div className="flex flex-1 flex-col pt-4 pb-3">
          {branch.district && (
            <p className="text-xs font-medium text-muted">{branch.district}</p>
          )}
          <h3 className="mt-1 text-xl leading-tight font-medium text-brand group-hover:underline group-hover:underline-offset-4">
            {branch.name}
          </h3>
          {branch.transit && (
            <p className="mt-1.5 text-sm text-muted">{branch.transit}</p>
          )}
          <div className="mt-auto flex items-center justify-between gap-3 pt-3">
            <p className="text-sm text-muted">
              {formatHour(branch.openHour)}–{formatHour(branch.closeHour)} น.
            </p>
            <Icon name="arrow" className="text-xl text-brand" />
          </div>
        </div>
      </Link>
    </article>
  );
}
