import { adminService } from "@/container";
import { AdminRoutes } from "@/features/admin/admin.routes";
import { requireAdmin } from "@/features/admin/server/admin-session";
import { Button } from "@/shared/components/ui/button";
import { bangkokToday, formatNumber } from "@/shared/lib/format";

export default async function AdminPage() {
  const { token } = await requireAdmin();
  const today = bangkokToday();
  const [branches, spaces, bookings] = await Promise.all([
    adminService.getBranches(token),
    adminService.getSpaces(token),
    adminService.getBookings(token, 1, undefined, today),
  ]);
  const totals = [
    { label: "สาขา", value: branches.length, href: AdminRoutes.branches },
    { label: "พื้นที่", value: spaces.length, href: AdminRoutes.spaces },
    { label: "รายการจองวันนี้", value: bookings.pagination.totalItems, href: `${AdminRoutes.bookings}?${new URLSearchParams({ date: today })}` },
  ];

  return (
    <div className="grid gap-5">
      <h1 className="border-b border-line pb-4 text-3xl font-medium text-brand">ภาพรวม</h1>
      <dl className="grid gap-4 sm:grid-cols-3">
        {totals.map(({ label, value, href }) => (
          <div key={label} className="grid justify-items-start gap-2 rounded-sm border border-line bg-surface p-5">
            <dt className="text-sm text-muted">{label}</dt>
            <dd className="text-3xl font-semibold text-brand">{formatNumber(value)}</dd>
            <Button href={href} variant="outline" size="small">ดู{label}</Button>
          </div>
        ))}
      </dl>
    </div>
  );
}
