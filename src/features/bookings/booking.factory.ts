import { formatBangkokDateTime, formatNumber } from "@/shared/lib/format";
import type { PaginatedResponse } from "@/shared/types/response";
import type { Booking } from "./booking.schema";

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
) {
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
      isPaid: booking.paymentStatus === "Success",
      canCancel:
        (booking.status === "Confirmed" ||
          booking.status === "PendingPayment") &&
        Date.parse(booking.startAt) > now,
    })),
  };
}

export type BookingHistoryItem = ReturnType<
  typeof createBookingHistory
>["bookings"][number];
