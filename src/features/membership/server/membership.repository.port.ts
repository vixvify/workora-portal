import type { Enrollment, Membership, MembershipAccount, MembershipPlan } from "../membership";

export interface MembershipRepository {
  findMany(): Promise<readonly MembershipPlan[]>;
  findAccount(token: string): Promise<MembershipAccount>;
  enroll(token: string, request: Enrollment): Promise<Membership>;
}
