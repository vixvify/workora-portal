import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import type { Branch } from "../branch";
import { BranchCard } from "./branch-card";
import { BranchMap } from "./branch-map";

type BranchListProps = {
  branches: readonly Branch[];
};

export function BranchList({ branches }: BranchListProps) {
  if (branches.length === 0) {
    return (
      <EmptyState
        icon={<Icon name="location" />}
        title="ยังไม่มีสาขาที่เปิดให้บริการในขณะนี้"
        description="โปรดติดตามสาขาใหม่ในกรุงเทพฯ เร็วๆ นี้"
      />
    );
  }

  return (
    <div className="grid gap-8">
      <section aria-labelledby="branch-list-heading">
        <h2 id="branch-list-heading" className="mb-4 text-lg font-bold text-ink">
          สาขาทั้งหมด
        </h2>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
      </section>
      <BranchMap branches={branches} />
    </div>
  );
}
