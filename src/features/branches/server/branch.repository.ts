import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { BranchSchema } from "../branch.schema";
import type { BranchRepository } from "./branch.repository.port";

export class BranchRepositoryImpl implements BranchRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany() {
    return this.http.read("api/branches", BranchSchema.array());
  }

  findById(id: string) {
    return this.http.find(
      `api/branches/${encodeURIComponent(id)}`,
      BranchSchema,
    );
  }
}
