import { z } from "zod";
import { SpaceDateSchema, SpaceIdSchema } from "@/features/spaces/space.schema";
import { PaginatedResponseSchema } from "@/shared/lib/api-response";
import { PublicIdSchema } from "@/shared/lib/validation";

export const BookingIdSchema = PublicIdSchema;
export const BOOKING_PAGE_SIZE = 20;

function formInteger(min: number, max: number) {
  return z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(min).max(max));
}

export const CreateBookingSchema = z.object({
  spaceId: SpaceIdSchema,
  date: SpaceDateSchema,
  startHour: formInteger(0, 23),
  durationHours: formInteger(1, 24),
});

export const BookingSchema = z.object({
  id: BookingIdSchema,
  bookingNumber: z.string().min(1),
  spaceId: SpaceIdSchema,
  spaceName: z.string(),
  branchName: z.string(),
  startAt: z.iso.datetime({ offset: true }),
  endAt: z.iso.datetime({ offset: true }),
  totalAmount: z.number().nonnegative(),
  status: z.enum([
    "PendingPayment",
    "Confirmed",
    "Completed",
    "Cancelled",
    "Expired",
  ]),
  cancelledAt: z.iso.datetime({ offset: true }).nullable(),
  paymentMethod: z.enum(["Mock", "PromptPay", "CreditCard"]).nullable(),
  paymentStatus: z.enum(["Pending", "Success", "Failed"]).nullable(),
});

export const BookingHistoryPageSchema = PaginatedResponseSchema(BookingSchema);

export const BookingPageSchema = z
  .string()
  .regex(/^\d+$/)
  .transform(Number)
  .pipe(z.number().int().min(1).max(100000));

export type Booking = z.infer<typeof BookingSchema>;
export type CreateBooking = z.infer<typeof CreateBookingSchema>;
export type BookingActionState = { message?: string };
