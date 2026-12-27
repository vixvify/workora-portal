import Table from "@mui/material/Table";
import TableHead from "@mui/material/TableHead";
import TableBody from "@mui/material/TableBody";
import TableRow from "@mui/material/TableRow";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { BookingFilters } from "./admin-filters";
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
  const query = {
    ...(filter ? { filter } : {}),
    ...(search ? { search } : {}),
    ...(branch ? { branch } : {}),
    ...(date ? { date } : {}),
  };

  return (
    <div className="grid min-w-0 grid-cols-1 gap-5">
      <h1 className="border-b border-line pb-4 text-3xl font-medium text-brand">
        รายการจอง
      </h1>
      <BookingFilters
        key={JSON.stringify(query)}
        filters={query}
        branches={branches.map(({ id, name }) => ({ id, name }))}
      />
      {result.items.length === 0 ? (
        <EmptyState title="ไม่พบรายการจอง" />
      ) : (
        <TableContainer className="admin-table">
          <Table className="w-full min-w-195 text-left text-sm">
            <TableHead className="bg-wash text-ink">
              <TableRow>
                <TableCell scope="col" className="p-3">
                  รายการ
                </TableCell>
                <TableCell scope="col" className="p-3">
                  ผู้จอง
                </TableCell>
                <TableCell scope="col" className="p-3">
                  เวลาเข้าใช้งาน
                </TableCell>
                <TableCell scope="col" className="p-3">
                  ยอดรวม
                </TableCell>
                <TableCell scope="col" className="p-3">
                  สถานะ
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {result.items.map((booking) => (
                <TableRow key={booking.id} className="border-t border-line">
                  <TableCell className="p-3">
                    <p className="font-semibold">{booking.spaceName}</p>
                    <p className="text-muted">{booking.branchName}</p>
                    <p className="font-mono text-xs text-muted">
                      {booking.bookingNumber}
                    </p>
                  </TableCell>
                  <TableCell className="max-w-52 wrap-anywhere p-3">
                    {booking.customerEmail}
                  </TableCell>
                  <TableCell className="whitespace-nowrap p-3">
                    <time dateTime={booking.startAt}>
                      {formatBangkokDateTime(booking.startAt)}
                    </time>
                    <br />
                    <time dateTime={booking.endAt}>
                      {formatBangkokDateTime(booking.endAt)}
                    </time>
                  </TableCell>
                  <TableCell className="p-3">
                    ฿{formatNumber(booking.totalAmount)}
                  </TableCell>
                  <TableCell className="whitespace-nowrap p-3">
                    {BOOKING_STATUS_LABELS[booking.status]}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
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
