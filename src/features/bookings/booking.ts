import type { z } from "zod";
import type {
  BookingSchema,
  BookingFilterSchema,
  BookingQuoteSchema,
  QuoteRequestSchema,
  CreateBookingSchema,
} from "./booking.schema";

export type Booking = z.infer<typeof BookingSchema>;
export type BookingFilter = z.infer<typeof BookingFilterSchema>;
export const bookingFilters: Record<BookingFilter, string> = {
  Upcoming: "กำลังใช้และรอเข้าใช้",
  Completed: "เสร็จสิ้น",
  Cancelled: "ยกเลิกแล้ว",
  Expired: "หมดอายุ",
};

export type BookingQuote = z.infer<typeof BookingQuoteSchema>;
export type QuoteRequest = z.infer<typeof QuoteRequestSchema>;
export type CreateBooking = z.infer<typeof CreateBookingSchema>;
export type BookingActionState = { message?: string; created?: boolean };

export function canExportBooking(booking: Booking, now: number) {
  return booking.status === "Confirmed" && Date.parse(booking.endAt) > now;
}

export function canCancelBooking(booking: Booking, now: number) {
  return (
    (booking.status === "Confirmed" || booking.status === "PendingPayment") &&
    Date.parse(booking.startAt) > now
  );
}

export type BookingHistoryItem = {
  id: string;
  spaceId: string;
  bookingNumber: string;
  spaceName: string;
  branchName: string;
  status: string;
  statusKey: Booking["status"];
  start: string;
  end: string;
  amount: string;
  discount: string | null;
  isPaid: boolean;
  covered: boolean;
  canCancel: boolean;
  canExport: boolean;
};
