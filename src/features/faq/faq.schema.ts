import { z } from "zod";

export const FaqSchema = z.object({
  id: z.string().min(1),
  question: z.string().min(1),
  answer: z.string().min(1),
});

export type Faq = z.infer<typeof FaqSchema>;
