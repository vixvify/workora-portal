import type { MembershipPlan } from "../membership";

export interface MembershipRepository {
  findMany(): Promise<readonly MembershipPlan[]>;
}
