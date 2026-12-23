import "server-only";
import { BranchIdSchema } from "../branch.schema";
import type { BranchRepository } from "./branch.repository.port";

export class BranchService {
  constructor(private readonly repository: BranchRepository) {}

  getBranches() {
    return this.repository.findMany();
  }

  async getBranchById(id: string) {
    const result = BranchIdSchema.safeParse(id);
    if (!result.success) return undefined;
    return this.repository.findById(result.data);
  }
}
