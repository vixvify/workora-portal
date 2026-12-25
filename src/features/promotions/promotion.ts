import type { z } from "zod";
import type { PromotionSchema } from "./promotion.schema";

export type Promotion = z.infer<typeof PromotionSchema>;
