import type { Branch } from "../branch";

export interface BranchRepository {
  findMany(): Promise<readonly Branch[]>;
  findById(id: string): Promise<Branch | undefined>;
}
