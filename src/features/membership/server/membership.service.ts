import "server-only";
import type { MembershipRepository } from "./membership.repository.port";

export class MembershipService {
  constructor(private readonly repository: MembershipRepository) {}

  getPlans() {
    return this.repository.findMany();
  }
}
