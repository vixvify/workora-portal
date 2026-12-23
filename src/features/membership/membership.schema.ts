import { z } from "zod";

export const MembershipPlanSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  description: z.string(),
  monthlyPrice: z.number().int().nonnegative(),
  deskDays: z.number().int().positive().nullable(),
  meetingHours: z.number().int().nonnegative(),
  allBranches: z.boolean(),
});

export type MembershipPlan = z.infer<typeof MembershipPlanSchema>;
