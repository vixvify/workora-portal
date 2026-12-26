import { bookingFilters } from "@/features/bookings/booking";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Input, Select } from "@/shared/components/ui/input";
import { ListPagination } from "@/shared/components/ui/list-pagination";
import { formatBangkokDateTime, formatNumber } from "@/shared/lib/format";
import {
  BOOKING_STATUS_LABELS,
  type AdminBookingPage,
  type AdminBookingQuery,
  type AdminBranch,
} from "../admin";
import { AdminRoutes } from "../admin.routes";

type AdminBookingListProps = Readonly<{
  result: AdminBookingPage;
  branches: readonly AdminBranch[];
  filters: AdminBookingQuery;
}>;

export function AdminBookingList({
  result,
  branches,
  filters: { branch, date, filter, search },
}: AdminBookingListProps) {
  const query = { ...(filter ? { filter } : {}), ...(search ? { search } : {}), ...(branch ? { branch } : {}), ...(date ? { date } : {}) };

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <h1 className="border-b border-line pb-4 text-3xl font-medium text-brand">
        รายการจอง
      </h1>
      <form
        action={AdminRoutes.bookings}
        key={JSON.stringify(query)}
        className="admin-catalog-form grid items-end gap-3 sm:grid-cols-2 xl:grid-cols-3"
      >
        <Input name="search" label="ค้นหารายการ" placeholder="รหัสจอง ชื่อพื้นที่ หรืออีเมล" defaultValue={search} maxLength={150} />
        <Select name="filter" label="สถานะ" defaultValue={filter ?? ""}>
          <option value="">ทุกสถานะ</option>
          {Object.entries(bookingFilters).map(([key, label]) => <option key={key} value={key}>{label}</option>)}
        </Select>
        <Select name="branch" label="สาขา" defaultValue={branch ?? ""}>
          <option value="">ทุกสาขา</option>
          {branches.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </Select>
        <Input
          name="date"
          label="วันที่เข้าใช้งาน"
          type="date"
          defaultValue={date}
        />
        <Button type="submit" variant="outline">
          แสดงผล
        </Button>
        {(branch || date || filter || search) && (
          <Button href={AdminRoutes.bookings} variant="ghost">
            ล้างตัวกรอง
          </Button>
        )}
      </form>
      {result.items.length === 0 ? (
        <EmptyState title="ไม่พบรายการจอง" />
      ) : (
        <div className="overflow-x-auto rounded-sm border border-line bg-surface">
          <table className="w-full min-w-195 text-left text-sm">
            <thead className="bg-wash text-ink">
              <tr>
                <th scope="col" className="p-3">
                  รายการ
                </th>
                <th scope="col" className="p-3">
                  ผู้จอง
                </th>
                <th scope="col" className="p-3">
                  เวลาเข้าใช้งาน
                </th>
                <th scope="col" className="p-3">
                  ยอดรวม
                </th>
                <th scope="col" className="p-3">
                  สถานะ
                </th>
              </tr>
            </thead>
            <tbody>
              {result.items.map((booking) => (
                <tr key={booking.id} className="border-t border-line">
                  <td className="p-3">
                    <p className="font-semibold">{booking.spaceName}</p>
                    <p className="text-muted">{booking.branchName}</p>
                    <p className="font-mono text-xs text-muted">
                      {booking.bookingNumber}
                    </p>
                  </td>
                  <td className="max-w-52 wrap-anywhere p-3">
                    {booking.customerEmail}
                  </td>
                  <td className="whitespace-nowrap p-3">
                    <time dateTime={booking.startAt}>
                      {formatBangkokDateTime(booking.startAt)}
                    </time>
                    <br />
                    <time dateTime={booking.endAt}>
                      {formatBangkokDateTime(booking.endAt)}
                    </time>
                  </td>
                  <td className="p-3">฿{formatNumber(booking.totalAmount)}</td>
                  <td className="whitespace-nowrap p-3">
                    {BOOKING_STATUS_LABELS[booking.status]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      <ListPagination
        pagination={result.pagination}
        itemLabel="รายการจอง"
        basePath={AdminRoutes.bookings}
        query={query}
      />
    </div>
  );
}
