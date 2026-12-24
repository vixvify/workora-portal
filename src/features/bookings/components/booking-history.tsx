import Link from "next/link";
import { Button } from "@/shared/components/ui/button";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { BookingHistoryItem } from "../booking.factory";
import type { Booking } from "../booking.schema";
import { CancelBookingForm } from "./cancel-booking-form";

const statusBadgeStyles: Record<Booking["status"], string> = {
  Confirmed: "border-success/25 bg-success/10 text-success",
  PendingPayment: "border-amber-600/25 bg-amber-50 text-amber-800",
  Completed: "border-brand/20 bg-brand/8 text-brand",
  Cancelled: "border-line bg-canvas text-muted",
  Expired: "border-line bg-canvas text-muted",
};

export function BookingHistory({
  bookings,
}: Readonly<{ bookings: readonly BookingHistoryItem[] }>) {
  if (bookings.length === 0) {
    return (
      <EmptyState
        title="ยังไม่มีประวัติการจอง"
        description="เมื่อคุณจองโต๊ะทำงาน ห้องประชุม หรือห้องส่วนตัว รายการทั้งหมดจะแสดงที่นี่"
        action={<Button href={AppRoutes.spaces}>สำรวจพื้นที่ทำงาน</Button>}
      />
    );
  }

  return (
    <ul className="grid gap-4">
      {bookings.map((booking) => (
        <li
          key={booking.id}
          className="surface-panel p-5 transition-shadow hover:shadow-md sm:p-6"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="font-mono text-xs font-medium tracking-wide text-muted">
              {booking.bookingNumber}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {booking.isPaid && (
                <span className="inline-flex items-center gap-1 rounded-full border border-success/20 bg-success/8 px-2.5 py-0.5 text-xs font-medium text-success">
                  <Icon name="check" className="text-xs" /> ชำระเงินแล้ว
                </span>
              )}
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${statusBadgeStyles[booking.statusKey]}`}
              >
                {booking.status}
              </span>
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="grid gap-1.5">
              <Link
                href={AppRoutes.space(booking.spaceId)}
                className="w-fit text-lg font-bold text-ink transition-colors hover:text-brand hover:underline"
              >
                {booking.spaceName}
              </Link>
              <p className="inline-flex items-center gap-1.5 text-sm text-muted">
                <Icon name="location" className="text-base text-brand" />
                {booking.branchName}
              </p>
              <p className="inline-flex items-center gap-1.5 text-sm text-ink">
                <Icon name="clock" className="text-base text-muted" />
                {booking.start} – {booking.end}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-col sm:items-end">
              <p className="text-right">
                <span className="block text-xs text-muted">ยอดสุทธิ</span>
                <strong className="text-xl font-bold text-brand">
                  ฿{booking.amount}
                </strong>
              </p>
              {booking.canCancel && (
                <CancelBookingForm
                  id={booking.id}
                  bookingNumber={booking.bookingNumber}
                  spaceName={booking.spaceName}
                />
              )}
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
