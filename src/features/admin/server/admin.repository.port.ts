import type { AdminBookingPage, AdminBranch, AdminSpace, BranchInput, SpaceInput } from "../admin";

export interface AdminRepository {
  findBranches(token: string): Promise<AdminBranch[]>;
  findBranch(token: string, id: string): Promise<AdminBranch>;
  findSpaces(token: string, branch?: string): Promise<AdminSpace[]>;
  findSpace(token: string, id: string): Promise<AdminSpace>;
  findBookings(token: string, page: number, branch?: string, date?: string): Promise<AdminBookingPage>;
  saveBranch(token: string, id: string | undefined, input: BranchInput, image?: File): Promise<AdminBranch>;
  saveSpace(token: string, id: string | undefined, input: SpaceInput, image?: File): Promise<AdminSpace>;
}
