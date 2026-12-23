import type { Branch } from "../branch";
import { BranchMap } from "./branch-map";
import { SpaceCard } from "@/features/spaces/components/space-card";
import type { Space } from "@/features/spaces/space";
import { Icon } from "@/shared/components/ui/icon";
import { MediaImage } from "@/shared/components/ui/media-image";
import { SectionHeading } from "@/shared/components/ui/section-heading";
import { formatHour } from "@/shared/lib/format";

type BranchDetailsProps = {
  branch: Branch;
  spaces: readonly Space[];
  demo: boolean;
};

export function BranchDetails({ branch, spaces, demo }: BranchDetailsProps) {
  return (
    <div className="grid gap-8">
      <div className="grid gap-5 lg:grid-cols-[1.15fr_1fr]">
        <div className="surface-panel overflow-hidden">
          <div className="relative aspect-[16/9] bg-line">
            <MediaImage
              src={branch.image}
              alt={branch.imageAlt}
              fill
              preload
              sizes="(min-width: 1024px) 52vw, 95vw"
              className="object-cover"
            />
          </div>
          <section className="p-5 sm:p-6">
            <h2 className="text-xl font-bold">เกี่ยวกับสาขา</h2>
            <p className="mt-3 leading-relaxed text-muted">
              {branch.description}
            </p>
            <p className="mt-4 flex items-center gap-2 text-sm text-muted">
              <Icon name="location" />
              {branch.address}
            </p>
            <p className="mt-3 flex items-center gap-2 text-sm text-muted">
              <Icon name="clock" />
              เปิดทุกวัน {formatHour(branch.openHour)}–
              {formatHour(branch.closeHour)} น.
            </p>
          </section>
        </div>
        <BranchMap branches={[branch]} demo={demo} />
      </div>
      <section>
        <SectionHeading title="พื้นที่ในสาขานี้" />
        {spaces.length > 0 ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {spaces.map((space) => (
              <SpaceCard
                key={space.id}
                space={space}
                branchName={branch.name}
              />
            ))}
          </div>
        ) : (
          <p className="text-muted">ยังไม่มีพื้นที่ที่แสดงในสาขานี้</p>
        )}
      </section>
    </div>
  );
}
