import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleMembershipError } from "./membership.errors";
import { MEMBERSHIP_MESSAGES } from "../membership.constants";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import type { Enrollment } from "../membership";
import type { MembershipRepository } from "./membership.repository.port";

const request = createServiceRequest(handleMembershipError);

export class MembershipService {
  constructor(private readonly repository: MembershipRepository) {}

  getPlans() {
    return request(MEMBERSHIP_MESSAGES.plansFailed, () =>
      this.repository.findMany(),
    );
  }

  getAccount(token: string) {
    return request(
      MEMBERSHIP_MESSAGES.accountFailed,
      () => this.repository.findAccount(token),
      (error) => isWorkoraHttpError(error, 401),
    );
  }

  enroll(token: string, request: Enrollment) {
    return request(MEMBERSHIP_MESSAGES.enrollFailed, () =>
      this.repository.enroll(token, request),
    );
  }
}
