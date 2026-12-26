import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Input, Select } from "@/shared/components/ui/input";
import { ListPagination } from "@/shared/components/ui/list-pagination";
import { formatCalendarDate, formatNumber } from "@/shared/lib/format";
import type { MemberPage, MemberQuery } from "../admin";
import { AdminRoutes } from "../admin.routes";

type MemberListProps = { filters: MemberQuery; result: MemberPage };

export function AdminMemberList({ filters: { search, expired }, result }: MemberListProps) {
  const query = { ...(search ? { search } : {}), ...(expired ? { expired } : {}) };
  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line pb-4">
        <h1 className="text-3xl font-medium text-brand">สมาชิก</h1>
        <Button href={AdminRoutes.content} variant="outline">จัดการแพ็กเกจ</Button>
      </div>
      <form action={AdminRoutes.memberships} key={JSON.stringify(query)}
        className="admin-catalog-form grid items-end gap-3 sm:grid-cols-2 lg:grid-cols-[1fr_12rem_auto_auto]">
        <Input name="search" label="ค้นหาสมาชิก" placeholder="อีเมลหรือชื่อแพ็กเกจ" defaultValue={search} maxLength={150} />
        <Select name="expired" label="สถานะ" defaultValue={expired ?? "false"}>
          <option value="false">ใช้งานอยู่</option>
          <option value="true">หมดอายุ</option>
        </Select>
        <Button type="submit">แสดงผล</Button>
        {(search || expired === "true") && <Button href={AdminRoutes.memberships} variant="ghost">ล้างตัวกรอง</Button>}
      </form>
      {result.items.length === 0 ? <EmptyState title="ไม่พบสมาชิก" /> : (
        <ul className="surface-panel divide-y divide-line">
          {result.items.map((item) => (
            <li key={item.id} className="grid gap-2 p-4 sm:grid-cols-[1fr_auto] sm:gap-4">
              <div className="wrap-anywhere">
                <p className="font-medium text-brand">{item.email}</p>
                <p className="mt-1 text-sm text-muted">{item.planName} · {item.branchName ?? "ทุกสาขา"}</p>
              </div>
              <div className="sm:text-right">
                <p className="font-medium">฿{formatNumber(item.amountPaid)}</p>
                <p className="mt-1 text-sm text-muted">{formatCalendarDate(item.startsOn)} – {formatCalendarDate(item.lastDay)}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
      <ListPagination pagination={result.pagination} basePath={AdminRoutes.memberships} itemLabel="รายการ" query={query} />
    </div>
  );
}
