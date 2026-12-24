import Link from "next/link";
import { Icon } from "@/shared/components/ui/icon";
import { MediaImage } from "@/shared/components/ui/media-image";
import { formatHour } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { Branch } from "../branch";

export function BranchCard({ branch }: Readonly<{ branch: Branch }>) {
  return (
    <article className="surface-panel group flex h-full flex-col overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:border-brand/35 hover:shadow-md">
      <div className="relative aspect-[16/9] bg-line">
        <MediaImage
          src={branch.image}
          alt={branch.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
          className="object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
        />
        {branch.district && (
          <span className="absolute top-3 left-3 rounded-full bg-surface/92 px-3 py-1 text-xs font-semibold text-brand shadow-xs backdrop-blur-xs">
            {branch.district}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-ink">{branch.name}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <Icon name="location" className="shrink-0 text-brand" />
          {branch.transit}
        </p>
        <p className="mt-1.5 flex items-center gap-2 text-sm text-muted">
          <Icon name="clock" className="shrink-0" />
          เปิดทุกวัน {formatHour(branch.openHour)}–{formatHour(branch.closeHour)} น.
        </p>
        <div className="mt-auto border-t border-line pt-4">
          <Link
            href={AppRoutes.branch(branch.id)}
            aria-label={`ดูรายละเอียด ${branch.name}`}
            className="inline-flex min-h-9 items-center gap-1.5 rounded-lg px-2 text-sm font-semibold text-brand transition-colors hover:bg-brand/8"
          >
            ดูรายละเอียดสาขา <Icon name="arrow" className="text-sm" />
          </Link>
        </div>
      </div>
    </article>
  );
}
