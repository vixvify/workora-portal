import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import type { Enrollment } from "../membership";
import { MembershipAccountSchema, MembershipPlanSchema, MembershipSchema } from "../membership.schema";
import type { MembershipRepository } from "./membership.repository.port";

export class MembershipRepositoryImpl implements MembershipRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findMany() {
    return this.http.read("api/membership/plans", MembershipPlanSchema.array());
  }

  findAccount(token: string) {
    return this.http.read("api/membership/me", MembershipAccountSchema, undefined, token);
  }

  enroll(token: string, request: Enrollment) {
    return this.http.send("api/membership/enroll", request, MembershipSchema, token);
  }
}
