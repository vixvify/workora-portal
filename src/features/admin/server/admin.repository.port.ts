import type { PortalContent } from "../content.schema";
import type { MemberPage, MemberQuery, AdminBookingQuery, AdminOverview, AdminBookingPage, AdminBranch, AdminSpace, BranchInput, SpaceInput } from "../admin";

export interface AdminRepository {
  findMembers(token: string, filters: MemberQuery): Promise<MemberPage>;
  findOverview(token: string): Promise<AdminOverview>;
  findContent(token: string): Promise<PortalContent>;
  publish(token: string, data: PortalContent): Promise<PortalContent>;
  findBranches(token: string): Promise<AdminBranch[]>;
  findBranch(token: string, id: string): Promise<AdminBranch>;
  findSpaces(token: string, branch?: string): Promise<AdminSpace[]>;
  findSpace(token: string, id: string): Promise<AdminSpace>;
  findBookings(token: string, query: AdminBookingQuery): Promise<AdminBookingPage>;
  saveBranch(token: string, id: string | undefined, input: BranchInput, image?: File): Promise<AdminBranch>;
  saveSpace(token: string, id: string | undefined, input: SpaceInput, image?: File): Promise<AdminSpace>;
}
