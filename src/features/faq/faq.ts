import type { z } from "zod";
import type { FaqSchema } from "./faq.schema";

export type Faq = z.infer<typeof FaqSchema>;
