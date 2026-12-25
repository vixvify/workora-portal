import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Select } from "@/shared/components/ui/input";
import { formatNumber } from "@/shared/lib/format";
import {
  SPACE_STATUS_LABELS,
  SPACE_TYPE_LABELS,
  type AdminBranch,
  type AdminSpace,
} from "../admin";
import { AdminRoutes } from "../admin.routes";

export function AdminBranchList({
  branches,
}: Readonly<{ branches: readonly AdminBranch[] }>) {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-medium text-brand">สาขา</h1>
        <Button href={AdminRoutes.branch("new")}>เพิ่มสาขา</Button>
      </div>
      {branches.length === 0 ? (
        <EmptyState title="ยังไม่มีสาขา" />
      ) : (
        <div className="overflow-x-auto rounded-sm border border-line bg-surface">
          <table className="w-full min-w-140 text-left text-sm">
            <thead className="bg-wash text-ink">
              <tr>
                <th scope="col" className="p-3">
                  สาขา
                </th>
                <th scope="col" className="p-3">
                  เวลาเปิด–ปิด
                </th>
                <th scope="col" className="p-3">
                  สถานะ
                </th>
                <th scope="col" className="p-3">
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody>
              {branches.map((branch) => (
                <tr key={branch.id} className="border-t border-line">
                  <td className="p-3">
                    <p className="font-semibold">{branch.name}</p>
                    <p className="text-muted">{branch.address}</p>
                  </td>
                  <td className="whitespace-nowrap p-3">
                    {branch.openTime}–{branch.closeTime} น.
                  </td>
                  <td className="whitespace-nowrap p-3">
                    {branch.isActive ? "เปิดใช้งาน" : "ปิดใช้งาน"}
                  </td>
                  <td className="p-3">
                    <Button
                      href={AdminRoutes.branch(branch.id)}
                      variant="outline"
                      size="small"
                      aria-label={`แก้ไข ${branch.name}`}
                    >
                      แก้ไข
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

type AdminSpaceListProps = Readonly<{
  spaces: readonly AdminSpace[];
  branches: readonly AdminBranch[];
  branch?: string;
}>;

export function AdminSpaceList({
  spaces,
  branches,
  branch,
}: AdminSpaceListProps) {
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-medium text-brand">พื้นที่</h1>
        <Button href={AdminRoutes.space("new")}>เพิ่มพื้นที่</Button>
      </div>
      <form
        action={AdminRoutes.spaces}
        className="flex flex-wrap items-end gap-3"
      >
        <Select name="branch" label="สาขา" defaultValue={branch ?? ""}>
          <option value="">ทุกสาขา</option>
          {branches.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
        <Button type="submit" variant="outline">
          แสดงผล
        </Button>
      </form>
      {spaces.length === 0 ? (
        <EmptyState title="ยังไม่มีพื้นที่" />
      ) : (
        <div className="overflow-x-auto rounded-sm border border-line bg-surface">
          <table className="w-full min-w-155 text-left text-sm">
            <thead className="bg-wash text-ink">
              <tr>
                <th scope="col" className="p-3">
                  พื้นที่
                </th>
                <th scope="col" className="p-3">
                  ราคา/ชม.
                </th>
                <th scope="col" className="p-3">
                  ความจุ
                </th>
                <th scope="col" className="p-3">
                  สถานะ
                </th>
                <th scope="col" className="p-3">
                  จัดการ
                </th>
              </tr>
            </thead>
            <tbody>
              {spaces.map((space) => (
                <tr key={space.id} className="border-t border-line">
                  <td className="p-3">
                    <p className="font-semibold">{space.name}</p>
                    <p className="text-muted">
                      {space.branchName} · {SPACE_TYPE_LABELS[space.type]}
                    </p>
                  </td>
                  <td className="p-3">฿{formatNumber(space.hourlyRate)}</td>
                  <td className="p-3">{space.capacity} คน</td>
                  <td className="whitespace-nowrap p-3">
                    {SPACE_STATUS_LABELS[space.status]}
                  </td>
                  <td className="p-3">
                    <Button
                      href={AdminRoutes.space(space.id)}
                      variant="outline"
                      size="small"
                      aria-label={`แก้ไข ${space.name}`}
                    >
                      แก้ไข
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
