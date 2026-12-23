import { BranchCard } from "./branch-card";
import { BranchMap } from "./branch-map";
import type { Branch } from "../branch";

type BranchListProps = {
  branches: readonly Branch[];
  demo: boolean;
};

export function BranchList({ branches, demo }: BranchListProps) {
  if (branches.length === 0) {
    return (
      <p className="surface-panel px-5 py-8 text-center text-muted">
        ยังไม่มีสาขาที่แสดงในขณะนี้
      </p>
    );
  }

  return (
    <div className="grid gap-7">
      <section aria-labelledby="branch-list-heading">
        <h2 id="branch-list-heading" className="mb-4 text-xl font-bold">
          สาขาทั้งหมด
        </h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {branches.map((branch) => (
            <BranchCard key={branch.id} branch={branch} />
          ))}
        </div>
      </section>
      <BranchMap branches={branches} demo={demo} />
    </div>
  );
}
