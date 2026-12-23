import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { MembershipPlanSchema } from "../membership.schema";
import type { MembershipRepository } from "./membership.repository.port";

export class MembershipRepositoryImpl implements MembershipRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany() {
    return this.http.read("api/membership/plans", MembershipPlanSchema.array());
  }
}
