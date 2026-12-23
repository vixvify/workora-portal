import "server-only";
import { branches, findBranch } from "../branches.mock";
import type { BranchRepository } from "./branch.repository.port";

export const demoBranchRepository: BranchRepository = {
  async findMany() {
    return branches;
  },
  async findById(id) {
    return findBranch(id);
  },
};
