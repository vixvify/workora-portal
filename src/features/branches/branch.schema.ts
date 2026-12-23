import { z } from "zod";
import { PublicImageSchema } from "@/shared/lib/public-image.schema";
import { PublicIdSchema } from "@/shared/lib/validation";

export const BranchIdSchema = PublicIdSchema;

export const BranchSchema = z
  .object({
    id: BranchIdSchema,
    name: z.string().min(1),
    district: z.string(),
    transit: z.string(),
    address: z.string(),
    description: z.string(),
    image: PublicImageSchema,
    imageAlt: z.string(),
    openHour: z.number().int().min(0).max(23),
    closeHour: z.number().int().min(1).max(24),
    coordinates: z.tuple([
      z.number().min(-85).max(85),
      z.number().min(-180).max(180),
    ]),
  })
  .refine(
    (branch) => branch.openHour < branch.closeHour,
    "Closing hour must be after opening hour",
  );
