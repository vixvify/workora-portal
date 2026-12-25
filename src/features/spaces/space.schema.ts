import { z } from "zod";
import { BranchIdSchema } from "@/features/branches/branch.schema";
import { PublicImageSchema } from "@/shared/lib/public-image.schema";
import {
  integerText,
  optionalSearchParam,
  PublicIdSchema,
  ReservationDateSchema,
  StartHourSchema,
} from "@/shared/lib/validation";

export const SpaceIdSchema = PublicIdSchema;
export const SpaceDateSchema = ReservationDateSchema;
export const SpaceTypeSchema = z.enum(["desk", "meeting", "office"]);

export const SpaceSchema = z.object({
  id: SpaceIdSchema,
  name: z.string().min(1),
  type: SpaceTypeSchema,
  branchId: BranchIdSchema,
  description: z.string(),
  image: PublicImageSchema,
  imageAlt: z.string(),
  capacity: z.number().int().positive(),
  hourlyPrice: z.number().int().nonnegative(),
  amenities: z.array(z.string()),
});

export const AvailabilitySlotSchema = z.object({
  hour: StartHourSchema,
  available: z.boolean(),
  status: z.enum(["available", "booked", "elapsed"]).optional(),
});

export const SpaceAvailabilitySchema = AvailabilitySlotSchema.array().refine(
  (slots) => new Set(slots.map(({ hour }) => hour)).size === slots.length,
  "Duplicate availability hour",
);

export const SearchSpaceQuerySchema = z.object({
  branch: optionalSearchParam(BranchIdSchema),
  type: optionalSearchParam(SpaceTypeSchema),
  date: optionalSearchParam(SpaceDateSchema),
  time: optionalSearchParam(integerText(StartHourSchema)),
  people: optionalSearchParam(integerText(z.number().int().min(1).max(1000))),
  maxPrice: optionalSearchParam(integerText(z.number().int().min(0).max(1000000))),
});

export const SpaceAvailabilityQuerySchema = SearchSpaceQuerySchema.pick({ date: true });
