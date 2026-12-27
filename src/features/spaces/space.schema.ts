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

const PeopleSchema = integerText(z.number().int().min(1).max(1000));
const PriceSchema = integerText(z.number().int().min(0).max(1000000));
const HourSchema = integerText(StartHourSchema);

export const SearchSpaceQuerySchema = z.object({
  branch: optionalSearchParam(BranchIdSchema),
  type: optionalSearchParam(SpaceTypeSchema),
  date: optionalSearchParam(SpaceDateSchema),
  time: optionalSearchParam(HourSchema),
  people: optionalSearchParam(PeopleSchema),
  maxPrice: optionalSearchParam(PriceSchema),
});

export const SpaceAvailabilityQuerySchema = SearchSpaceQuerySchema.pick({
  date: true,
});

const visitDateSchema = (today: string) =>
  SpaceDateSchema.refine(
    (date) => date >= today,
    "กรุณาเลือกวันนี้หรือวันที่ถัดไป",
  );

export const SpaceFilterSchema = (today: string) =>
  z.object({
    branch: z.literal("").or(BranchIdSchema),
    type: z.literal("").or(SpaceTypeSchema),
    date: z.literal("").or(visitDateSchema(today)),
    time: z.literal("").or(HourSchema).optional(),
    people: z.union([z.literal(""), PeopleSchema], "กรุณาระบุ 1–1,000 คน"),
    maxPrice: z
      .union([z.literal(""), PriceSchema], "กรุณาระบุราคา 0–1,000,000 บาท")
      .optional(),
  });

export const AvailabilityDateSchema = (today: string) =>
  z.object({ date: visitDateSchema(today) });
