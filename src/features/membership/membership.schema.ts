import { MEMBERSHIP_MESSAGES } from "./membership.constants";
import { z } from "zod";
import { BranchIdSchema } from "@/features/branches/branch.schema";
import { CalendarDateSchema, PublicIdSchema } from "@/shared/lib/validation";

export const MembershipPlanSchema = z.object({
  id: z.string().min(1).max(128),
  name: z.string().trim().min(1).max(150),
  description: z.string().max(2000),
  monthlyPrice: z.number().int().nonnegative().max(1000000),
  deskDays: z.number().int().positive().max(31).nullable(),
  meetingHours: z.number().int().nonnegative().max(744),
  allBranches: z.boolean(),
});

export const EnrollmentSchema = z
  .object({
    plan: MembershipPlanSchema,
    branchId: z
      .string()
      .min(1, MEMBERSHIP_MESSAGES.branch)
      .pipe(BranchIdSchema)
      .nullable(),
  })
  .refine(({ plan, branchId }) => plan.allBranches === (branchId === null));

export const MembershipSchema = z.object({
  id: PublicIdSchema,
  planName: z.string().min(1),
  branchName: z.string().nullable(),
  startsOn: CalendarDateSchema,
  lastDay: CalendarDateSchema,
  deskDays: MembershipPlanSchema.shape.deskDays,
  usedDays: z.number().int().nonnegative(),
  meetingHours: MembershipPlanSchema.shape.meetingHours,
  usedHours: z.number().int().nonnegative(),
  amountPaid: MembershipPlanSchema.shape.monthlyPrice,
  paymentMethod: z.literal("Mock"),
});

export const MembershipAccountSchema = z.object({
  current: MembershipSchema.nullable(),
  history: MembershipSchema.array(),
});
