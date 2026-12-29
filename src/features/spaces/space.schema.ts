import { SPACE_MESSAGES } from "./space.constants";
import { z } from "zod";
import { BranchIdSchema } from "@/features/branches/branch.schema";
import { PublicImageSchema } from "@/shared/lib/public-image.schema";
import {
  DurationHoursSchema,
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
  matchingStartHour: StartHourSchema.nullish(),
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

const PeopleSchema = integerText(z.number().int().min(1).max(1000));
const PriceSchema = integerText(z.number().int().min(0).max(1000000));
const DurationSchema = integerText(DurationHoursSchema);
const HourSchema = integerText(StartHourSchema);

export const SearchSpaceQuerySchema = z.object({
  branch: optionalSearchParam(BranchIdSchema),
  type: optionalSearchParam(SpaceTypeSchema),
  date: optionalSearchParam(SpaceDateSchema),
  time: optionalSearchParam(HourSchema),
  durationHours: optionalSearchParam(DurationSchema),
  people: optionalSearchParam(PeopleSchema),
  maxPrice: optionalSearchParam(PriceSchema),
});

export const SpaceAvailabilityQuerySchema = SearchSpaceQuerySchema.pick({
  date: true,
  time: true,
  durationHours: true,
});

const visitDateSchema = (today: string) =>
  SpaceDateSchema.refine((date) => date >= today, SPACE_MESSAGES.date);

export const SpaceFilterSchema = (today: string) =>
  z.object({
    branch: z.literal("").or(BranchIdSchema),
    type: z.literal("").or(SpaceTypeSchema),
    date: z.literal("").or(visitDateSchema(today)),
    time: z.literal("").or(HourSchema).optional(),
    durationHours: z.literal("").or(DurationSchema).optional(),
    people: z.union([z.literal(""), PeopleSchema], SPACE_MESSAGES.people),
    maxPrice: z
      .union([z.literal(""), PriceSchema], SPACE_MESSAGES.price)
      .optional(),
  });

export const AvailabilityDateSchema = (today: string) =>
  z.object({ date: visitDateSchema(today) });
