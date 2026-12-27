import { integerText } from "@/shared/lib/validation";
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
  monthlyPrice: integerText(MembershipPlanSchema.shape.monthlyPrice),
  meetingHours: integerText(MembershipPlanSchema.shape.meetingHours),
  deskDays: z.union([
    z.literal("").transform(() => null),
    integerText(MembershipPlanSchema.shape.deskDays.unwrap()),
  ]),
  allBranches: z.enum(["all", "one"]).transform((value) => value === "all"),
});

const PromotionFormSchema = PromotionSchema.extend({
  title: z.string().trim().min(1).max(150),
  offer: z.string().trim().min(1).max(250),
  description: z.string().trim().max(2000),
  terms: z
    .string()
    .transform((value) =>
      value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
    )
    .refine(
      (lines) => lines.every((line) => line.length <= 500),
      "กรุณากรอกไม่เกิน 500 ตัวอักษรต่อบรรทัด",
    )
    .pipe(z.array(z.string()).max(30)),
});

const QuestionFormSchema = FaqSchema.extend({
  question: z.string().trim().min(1).max(300),
  answer: z.string().trim().min(1).max(3000),
});

const ContactFormSchema = ContactInfoSchema.extend({
  name: ContactInfoSchema.shape.name.max(150),
  address: ContactInfoSchema.shape.address.max(1000),
  phone: z.union(
    [z.literal("").transform(() => null), z.e164()],
    "กรุณาใส่รหัสประเทศ เช่น +6621234567",
  ),
});

function replaceItem<T extends { id: string }>(list: T[], item: T) {
  return list.some((value) => value.id === item.id)
    ? list.map((value) => (value.id === item.id ? item : value))
    : [...list, item];
}

export const ContentFormSchema = z.discriminatedUnion("section", [
  z.object({
    section: z.literal("plans"),
    fields: PlanFormSchema.omit({ id: true }),
  }),
  z.object({
    section: z.literal("promotions"),
    fields: PromotionFormSchema.omit({ id: true }),
  }),
  z.object({
    section: z.literal("faq"),
    fields: QuestionFormSchema.omit({ id: true }),
  }),
  z.object({ section: z.literal("contact"), fields: ContactFormSchema }),
]);

export type ContentFormValues = z.input<typeof ContentFormSchema>;

export function buildPublication(
  content: PortalContent,
  value: z.output<typeof ContentFormSchema>,
  id?: string,
): PortalContent {
  if (value.section === "contact") return { ...content, contact: value.fields };
  const itemId = id ?? crypto.randomUUID();
  switch (value.section) {
    case "plans":
      return {
        ...content,
        plans: replaceItem(content.plans, { id: itemId, ...value.fields }),
      };
    case "promotions":
      return {
        ...content,
        promotions: replaceItem(content.promotions, {
          id: itemId,
          ...value.fields,
        }),
      };
    case "faq":
      return {
        ...content,
        faq: replaceItem(content.faq, { id: itemId, ...value.fields }),
      };
  }
}
