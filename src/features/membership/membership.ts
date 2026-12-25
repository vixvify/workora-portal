import type { z } from "zod";
import type { MembershipPlanSchema } from "./membership.schema";

export type MembershipPlan = z.infer<typeof MembershipPlanSchema>;
