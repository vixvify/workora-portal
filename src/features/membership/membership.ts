import type { z } from "zod";
import type { MembershipPlanSchema, MembershipSchema, MembershipAccountSchema, EnrollmentSchema } from "./membership.schema";

export type MembershipPlan = z.infer<typeof MembershipPlanSchema>;
export type MembershipAccount = z.infer<typeof MembershipAccountSchema>;
export type Membership = z.infer<typeof MembershipSchema>;
export type Enrollment = z.infer<typeof EnrollmentSchema>;
