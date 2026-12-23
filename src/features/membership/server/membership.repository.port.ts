import type { MembershipPlan } from "../membership.schema";

export interface MembershipRepository {
  findMany(): Promise<readonly MembershipPlan[]>;
}
