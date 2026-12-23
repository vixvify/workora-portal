import { z } from "zod";

export const PromotionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  offer: z.string().min(1),
  description: z.string(),
  terms: z.array(z.string()),
});

export type Promotion = z.infer<typeof PromotionSchema>;
