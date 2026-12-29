import { CalendarButton } from "./calendar-button";
import Chip from "@mui/material/Chip";
import { Button } from "@/shared/components/ui/button";
import Link from "next/link";
import { EmptyState } from "@/shared/components/ui/empty-state";
import { Icon } from "@/shared/components/ui/icon";
import { AppRoutes } from "@/shared/routes/routes";
import type { Booking, BookingHistoryItem } from "../booking";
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
        <li key={booking.id} className="surface-panel p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
            <span className="break-all font-mono text-xs font-medium tracking-wide text-muted">
              {booking.bookingNumber}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {booking.isPaid && (
                <Chip
                  size="small"
                  variant="outlined"
                  icon={<Icon name="check" className="text-xs" />}
                  className="border-success/20 bg-success/8 font-medium text-success"
                  label={
                    booking.covered
                      ? booking.statusKey === "Cancelled"
                        ? "คืนสิทธิ์แล้ว"
                        : "ใช้สิทธิ์สมาชิก"
                      : "ชำระเงินแล้ว"
                  }
                />
              )}
              <Chip
                size="small"
                variant="outlined"
                label={booking.status}
                className={`font-semibold ${statusBadgeStyles[booking.statusKey]}`}
              />
            </div>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="grid gap-1.5">
              <Link
                href={AppRoutes.space(booking.spaceId)}
                className="w-fit text-[1.4rem] font-semibold text-ink transition-colors hover:text-brand hover:underline"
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
              <div className="text-right">
                {booking.discount && (
                  <span className="block text-xs text-success">
                    {booking.statusKey === "Cancelled"
                      ? "ส่วนลดเดิม"
                      : "สิทธิ์สมาชิก"}{" "}
                    −฿{booking.discount}
                  </span>
                )}
                <span className="block text-xs text-muted">ยอดสุทธิ</span>
                <strong className="text-xl font-bold text-brand">
                  ฿{booking.amount}
                </strong>
              </div>
              {["Completed", "Cancelled", "Expired"].includes(
                booking.statusKey,
              ) && (
                <Button
                  href={AppRoutes.space(booking.spaceId)}
                  size="small"
                  variant="outline"
                >
                  จองอีกครั้ง
                </Button>
              )}
              {booking.canExport && <CalendarButton id={booking.id} />}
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
