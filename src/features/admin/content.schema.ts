import { z } from "zod";
import { ContactInfoSchema } from "@/features/contact/contact.schema";
import { FaqSchema } from "@/features/faq/faq.schema";
import { MembershipPlanSchema } from "@/features/membership/membership.schema";
import { PromotionSchema } from "@/features/promotions/promotion.schema";

export const PortalContentSchema = z.object({
  revision: z.guid(),
  plans: MembershipPlanSchema.array().max(100),
  promotions: PromotionSchema.array().max(100),
  faq: FaqSchema.array().max(100),
  contact: ContactInfoSchema.nullable(),
});

export type PortalContent = z.infer<typeof PortalContentSchema>;
export type ContentSection = Exclude<keyof PortalContent, "revision">;

const PlanFormSchema = MembershipPlanSchema.extend({
  monthlyPrice: z.coerce.number().pipe(MembershipPlanSchema.shape.monthlyPrice),
  meetingHours: z.coerce.number().pipe(MembershipPlanSchema.shape.meetingHours),
  deskDays: z.union([z.literal("").transform(() => null), z.coerce.number().int().min(1).max(31)]),
  allBranches: z.enum(["all", "one"]).transform((value) => value === "all"),
});

const PromotionFormSchema = PromotionSchema.extend({
  title: z.string().trim().min(1).max(150),
  offer: z.string().trim().min(1).max(250),
  description: z.string().trim().max(2000),
  terms: z.string().transform((value) => value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean))
    .pipe(z.array(z.string().max(500)).max(30)),
});

const QuestionFormSchema = FaqSchema.extend({
  question: z.string().trim().min(1).max(300),
  answer: z.string().trim().min(1).max(3000),
});

const ContactFormSchema = ContactInfoSchema.extend({
  phone: z.union([z.literal("").transform(() => null), z.e164()]),
});

function replaceItem<T extends { id: string }>(list: T[], item: T) {
  return list.some((value) => value.id === item.id)
    ? list.map((value) => value.id === item.id ? item : value)
    : [...list, item];
}

export function parsePublication(content: PortalContent, section: ContentSection, form: FormData, id?: string) {
  const fields = { ...Object.fromEntries(form), id: id ?? crypto.randomUUID() };
  switch (section) {
    case "plans": {
      const item = PlanFormSchema.safeParse(fields);
      return item.success && { ...content, plans: replaceItem(content.plans, item.data) };
    }
    case "promotions": {
      const item = PromotionFormSchema.safeParse(fields);
      return item.success && { ...content, promotions: replaceItem(content.promotions, item.data) };
    }
    case "faq": {
      const item = QuestionFormSchema.safeParse(fields);
      return item.success && { ...content, faq: replaceItem(content.faq, item.data) };
    }
    case "contact": {
      const item = ContactFormSchema.safeParse(fields);
      return item.success && { ...content, contact: item.data };
    }
  }
}
