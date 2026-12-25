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

export const BookingHistoryQuerySchema = z.object({
  page: optionalSearchParam(PageNumberSchema),
  created: optionalSearchParam(z.literal("1")),
});

export const CreateBookingSchema = z.object({
  spaceId: SpaceIdSchema,
  date: SpaceDateSchema,
  startHour: integerText(StartHourSchema),
  durationHours: integerText(DurationHoursSchema),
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
