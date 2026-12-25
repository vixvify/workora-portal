import type { z } from "zod";
import type { ContactInfoSchema } from "./contact.schema";

export type ContactInfo = z.infer<typeof ContactInfoSchema>;
