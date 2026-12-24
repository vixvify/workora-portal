import Link from "next/link";
import { AppRoutes } from "@/shared/routes/routes";
import type { BookingHistoryItem } from "../booking.factory";
import { CancelBookingForm } from "./cancel-booking-form";

export function BookingHistory({
  bookings,
}: Readonly<{ bookings: readonly BookingHistoryItem[] }>) {
  if (bookings.length === 0) {
    return (
      <p className="surface-panel p-5 text-muted">ไม่มีรายการจองในหน้านี้</p>
    );
  }

  return (
    <ul className="grid gap-4">
      {bookings.map((booking) => (
        <li
          key={booking.id}
          className="surface-panel grid gap-4 p-5 sm:grid-cols-[1fr_auto]"
        >
          <div>
            <p className="text-sm text-muted">{booking.bookingNumber}</p>
            <Link
              href={AppRoutes.space(booking.spaceId)}
              className="text-lg font-bold text-brand"
            >
              {booking.spaceName}
            </Link>
            <p className="text-muted">{booking.branchName}</p>
            <p className="mt-2">
              {booking.start} – {booking.end}
            </p>
            <p className="text-sm text-muted">
              ฿{booking.amount} · {booking.status}
              {booking.paidByMock ? " · ชำระเงินจำลองแล้ว" : ""}
            </p>
          </div>
          {booking.canCancel && <CancelBookingForm id={booking.id} />}
        </li>
      ))}
    </ul>
  );
}
