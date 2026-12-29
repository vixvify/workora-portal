import { BOOKING_MESSAGES } from "./booking.constants";
import { z } from "zod";
import { SpaceDateSchema, SpaceIdSchema } from "@/features/spaces/space.schema";
import { PaginatedResponseSchema } from "@/shared/lib/api-response";
import { PageNumberSchema } from "@/shared/lib/pagination";
import {
  DurationHoursSchema,
  integerText,
  optionalSearchParam,
  PublicIdSchema,
  StartHourSchema,
} from "@/shared/lib/validation";

export const BookingIdSchema = PublicIdSchema;

export const BookingFilterSchema = z.enum([
  "Upcoming",
  "Completed",
  "Cancelled",
  "Expired",
]);

export const BookingHistoryQuerySchema = z.object({
  filter: optionalSearchParam(BookingFilterSchema),
  page: optionalSearchParam(PageNumberSchema),
});

export const BookingQuoteSchema = z.object({
  subtotal: z.number().nonnegative(),
  memberDiscount: z.number().nonnegative(),
  totalAmount: z.number().nonnegative(),
  coveredHours: z.number().int().nonnegative(),
});

export const QuoteRequestSchema = z.object({
  spaceId: SpaceIdSchema,
  date: SpaceDateSchema,
  startHour: z
    .string()
    .min(1, BOOKING_MESSAGES.start)
    .pipe(integerText(StartHourSchema)),
  durationHours: z
    .string()
    .min(1, BOOKING_MESSAGES.duration)
    .pipe(integerText(DurationHoursSchema)),
});

export const CreateBookingSchema = QuoteRequestSchema.extend({
  expectedTotal: integerText(z.number().int().nonnegative()),
});

export const CancelBookingSchema = z.object({ id: BookingIdSchema });

export const BookingSchema = z.object({
  id: BookingIdSchema,
  bookingNumber: z.string().min(1),
  spaceId: SpaceIdSchema,
  spaceName: z.string(),
  branchName: z.string(),
  startAt: z.iso.datetime({ offset: true }),
  endAt: z.iso.datetime({ offset: true }),
  totalAmount: z.number().nonnegative(),
  memberDiscount: z.number().nonnegative().default(0),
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
