import type { Branch } from "@/features/branches/branch";
import { Button } from "@/shared/components/ui/button";
import { formatNumber } from "@/shared/lib/format";
import { AppRoutes } from "@/shared/routes/routes";
import type { Space } from "../space";
import { SpaceCard } from "./space-card";

type SpaceListProps = {
  spaces: readonly Space[];
  branches: readonly Branch[];
  date?: string;
  today: string;
};

export function SpaceList({ spaces, branches, date, today }: SpaceListProps) {
  const branchNames = new Map(branches.map(({ id, name }) => [id, name]));

  return (
    <section aria-labelledby="space-results-heading">
      <h2 id="space-results-heading" className="mt-8 mb-4 text-xl font-bold">
        พบ {formatNumber(spaces.length)} พื้นที่
      </h2>
      {spaces.length > 0 ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {spaces.map((space) => (
            <SpaceCard
              key={space.id}
              space={space}
              branchName={branchNames.get(space.branchId)}
              date={date}
            />
          ))}
        </div>
      ) : (
        <div className="surface-panel px-6 py-9 text-center">
          <p className="mb-5 text-muted">
            {date && date < today
              ? "เลือกวันนี้หรือวันถัดไปเพื่อดูเวลาว่าง"
              : "ลองเปลี่ยนวันที่หรือปรับตัวกรองเพื่อดูพื้นที่เพิ่มเติม"}
          </p>
          <Button href={AppRoutes.spaces} variant="outline">
            ดูพื้นที่ทั้งหมด
          </Button>
        </div>
      )}
    </section>
  );
}
