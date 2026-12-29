import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { Space } from "../space";
import { SpaceCard } from "./space-card";

type SpaceListProps = {
  spaces: readonly Space[];
  branches: readonly Branch[];
  date?: string;
  durationHours?: number;
  today: string;
};

export function SpaceList({
  spaces,
  branches,
  date,
  durationHours,
  today,
}: SpaceListProps) {
  const branchNames = new Map(branches.map(({ id, name }) => [id, name]));

  return (
    <section aria-labelledby="space-results-heading" className="mt-10">
      <div className="mb-4 flex items-baseline justify-between gap-2">
        <h2
          id="space-results-heading"
          className="text-2xl font-medium text-brand"
        >
          ผลการค้นหา
        </h2>
        <span className="text-sm text-muted">
          พบ {formatNumber(spaces.length)} พื้นที่
        </span>
      </div>
      {spaces.length > 0 ? (
        <div className="grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.map((space) => (
            <SpaceCard
              key={space.id}
              space={space}
              branchName={branchNames.get(space.branchId)}
              date={date}
              durationHours={durationHours}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={<Icon name="search" />}
          title="ไม่พบพื้นที่ที่ตรงกับเงื่อนไข"
          description={
            date && date < today
              ? "กรุณาเลือกวันนี้หรือวันถัดไปเพื่อดูช่วงเวลาที่ว่าง"
              : "ลองปรับตัวกรองสาขา ประเภท หรือช่วงเวลาเพื่อดูพื้นที่เพิ่มเติม"
          }
          action={
            <Button href={AppRoutes.spaces} variant="outline" size="small">
              ดูพื้นที่ทั้งหมด
            </Button>
          }
        />
      )}
    </section>
  );
}
