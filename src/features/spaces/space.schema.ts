import { z } from "zod";
import { BranchIdSchema } from "@/features/branches/branch.schema";
import { PublicImageSchema } from "@/shared/lib/public-image.schema";
import { firstSearchParam, PublicIdSchema } from "@/shared/lib/validation";

export const SpaceIdSchema = PublicIdSchema;
export const SpaceDateSchema = z.iso.date();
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

export const SpaceAvailabilitySchema = z
  .object({
    hour: z.number().int().min(0).max(23),
    available: z.boolean(),
    status: z.enum(["available", "booked", "elapsed"]).optional(),
  })
  .array()
  .refine(
    (slots) => new Set(slots.map(({ hour }) => hour)).size === slots.length,
    "Duplicate availability hour",
  );

function wholeNumber(min: number, max: number) {
  return z
    .string()
    .regex(/^\d+$/)
    .transform(Number)
    .pipe(z.number().int().min(min).max(max));
}

export const SearchSpaceQuerySchema = z.object({
  branch: z.preprocess(
    firstSearchParam,
    BranchIdSchema.optional().catch(undefined),
  ),
  type: z.preprocess(
    firstSearchParam,
    SpaceTypeSchema.optional().catch(undefined),
  ),
  date: z.preprocess(
    firstSearchParam,
    SpaceDateSchema.optional().catch(undefined),
  ),
  time: z.preprocess(
    firstSearchParam,
    wholeNumber(0, 23).optional().catch(undefined),
  ),
  people: z.preprocess(
    firstSearchParam,
    wholeNumber(1, 1000).optional().catch(undefined),
  ),
  maxPrice: z.preprocess(
    firstSearchParam,
    wholeNumber(0, 1000000).optional().catch(undefined),
  ),
});
