import type { z } from "zod";
import type { BookingSchema, CreateBookingSchema } from "./booking.schema";

export type Booking = z.infer<typeof BookingSchema>;
export type CreateBooking = z.infer<typeof CreateBookingSchema>;
export type BookingActionState = { message?: string; created?: boolean };

export function canCancelBooking(booking: Booking, now: number) {
  return (booking.status === "Confirmed" || booking.status === "PendingPayment")
    && Date.parse(booking.startAt) > now;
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
  isPaid: boolean;
  canCancel: boolean;
};
