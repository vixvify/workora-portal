import { formatBangkokDateTime, formatNumber } from "@/shared/lib/format";
import type { PaginatedResponse } from "@/shared/types/response";
import {
  canCancelBooking,
  canExportBooking,
  type Booking,
  type BookingHistoryItem,
} from "../booking";

const labels: Record<Booking["status"], string> = {
  PendingPayment: "รอชำระเงิน",
  Confirmed: "ยืนยันแล้ว",
  Completed: "เสร็จสิ้น",
  Cancelled: "ยกเลิกแล้ว",
  Expired: "หมดอายุ",
};

export function createBookingHistory(
  result: PaginatedResponse<Booking>,
  now: number,
): {
  pagination: PaginatedResponse<Booking>["pagination"];
  bookings: BookingHistoryItem[];
} {
  return {
    pagination: result.pagination,
    bookings: result.items.map((booking) => ({
      id: booking.id,
      spaceId: booking.spaceId,
      bookingNumber: booking.bookingNumber,
      spaceName: booking.spaceName,
      branchName: booking.branchName,
      status: labels[booking.status],
      statusKey: booking.status,
      start: formatBangkokDateTime(booking.startAt),
      end: formatBangkokDateTime(booking.endAt),
      amount: formatNumber(booking.totalAmount),
      discount: booking.memberDiscount
        ? formatNumber(booking.memberDiscount)
        : null,
      covered: booking.totalAmount === 0 && booking.memberDiscount > 0,
      isPaid: booking.paymentStatus === "Success",
      canExport: canExportBooking(booking, now),
      canCancel: canCancelBooking(booking, now),
    })),
  };
}
