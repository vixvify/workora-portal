import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleAdminError } from "./admin.errors";
import { ADMIN_MESSAGES } from "../admin.constants";
import type { PortalContent } from "../content.schema";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import type {
  MemberQuery,
  AdminBookingQuery,
  BranchInput,
  SpaceInput,
} from "../admin";
import type { AdminRepository } from "./admin.repository.port";

const request = createServiceRequest(handleAdminError);

export class AdminService {
  constructor(private readonly repository: AdminRepository) {}

  getMembers(token: string, filters: MemberQuery) {
    return request(ADMIN_MESSAGES.loadFailed, () =>
      this.repository.findMembers(token, filters),
    );
  }

  getOverview(token: string) {
    return request(ADMIN_MESSAGES.loadFailed, () =>
      this.repository.findOverview(token),
    );
  }

  getContent(token: string) {
    return request(ADMIN_MESSAGES.loadFailed, () =>
      this.repository.findContent(token),
    );
  }

  publish(token: string, data: PortalContent) {
    return request(ADMIN_MESSAGES.publishFailed, () =>
      this.repository.publish(token, data),
    );
  }

  getBranches(token: string) {
    return request(ADMIN_MESSAGES.loadFailed, () =>
      this.repository.findBranches(token),
    );
  }
  getBranch(token: string, id: string) {
    return request(
      ADMIN_MESSAGES.loadFailed,
      () => this.repository.findBranch(token, id),
      (error) => isWorkoraHttpError(error, 404),
    );
  }
  getSpaces(token: string, branch?: string) {
    return request(ADMIN_MESSAGES.loadFailed, () =>
      this.repository.findSpaces(token, branch),
    );
  }
  getSpace(token: string, id: string) {
    return request(
      ADMIN_MESSAGES.loadFailed,
      () => this.repository.findSpace(token, id),
      (error) => isWorkoraHttpError(error, 404),
    );
  }
  getBookings(token: string, query: AdminBookingQuery) {
    return request(ADMIN_MESSAGES.loadFailed, () =>
      this.repository.findBookings(token, query),
    );
  }

  saveBranch(
    token: string,
    id: string | undefined,
    input: BranchInput,
    image?: File,
  ) {
    return request(ADMIN_MESSAGES.saveBranchFailed, () =>
      this.repository.saveBranch(token, id, input, image),
    );
  }

  saveSpace(
    token: string,
    id: string | undefined,
    input: SpaceInput,
    image?: File,
  ) {
    return request(ADMIN_MESSAGES.saveSpaceFailed, () =>
      this.repository.saveSpace(token, id, input, image),
    );
  }
}
