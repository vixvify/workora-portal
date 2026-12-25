import "server-only";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import type { BranchRepository } from "./branch.repository.port";

export class BranchService {
  constructor(private readonly repository: BranchRepository) {}

  getBranches() {
    return this.repository.findMany();
  }

  async getBranchById(id: string) {
    try {
      return await this.repository.findById(id);
    } catch (error) {
      if (isWorkoraHttpError(error, 404)) return undefined;
      throw error;
    }
  }
}
