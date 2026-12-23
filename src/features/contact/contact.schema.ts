import { z } from "zod";

export const ContactInfoSchema = z.object({
  name: z.string().trim().min(1),
  email: z.email(),
  phone: z.e164().nullish(),
  address: z.string().trim().min(1),
});

export type ContactInfo = z.infer<typeof ContactInfoSchema>;
