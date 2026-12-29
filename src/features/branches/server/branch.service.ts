import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleBranchError } from "./branch.errors";
import { BRANCH_MESSAGES } from "../branch.constants";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import type { BranchRepository } from "./branch.repository.port";

const request = createServiceRequest(handleBranchError);

export class BranchService {
  constructor(private readonly repository: BranchRepository) {}

  getBranches() {
    return request(BRANCH_MESSAGES.loadFailed, () =>
      this.repository.findMany(),
    );
  }

  getBranchById(id: string) {
    return request(
      BRANCH_MESSAGES.loadFailed,
      () => this.repository.findById(id),
      (error) => isWorkoraHttpError(error, 404),
    );
  }
}
