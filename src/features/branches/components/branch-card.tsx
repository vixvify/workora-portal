import Link from "next/link";
import { MediaImage } from "@/shared/components/ui/media-image";
import { Icon } from "@/shared/components/ui/icon";
import { formatHour } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { Branch } from "../branch";

export function BranchCard({ branch }: Readonly<{ branch: Branch }>) {
  return (
    <article className="surface-panel h-full overflow-hidden">
      <div className="relative aspect-[16/9] bg-line">
        <MediaImage
          src={branch.image}
          alt={branch.imageAlt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 48vw, 95vw"
          className="object-cover"
        />
      </div>
      <div className="p-5">
        <h3 className="text-xl font-bold">{branch.name}</h3>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <Icon name="location" />
          {branch.transit}
        </p>
        <p className="mt-2 flex items-center gap-2 text-sm text-muted">
          <Icon name="clock" />
          {formatHour(branch.openHour)}–{formatHour(branch.closeHour)} น.
        </p>
        <Link
          href={AppRoutes.branch(branch.id)}
          aria-label={`ดูรายละเอียด ${branch.name}`}
          className="mt-3 inline-flex min-h-9 items-center gap-2 text-sm font-bold text-brand hover:underline"
        >
          ดูสาขา <Icon name="arrow" />
        </Link>
      </div>
    </article>
  );
}
