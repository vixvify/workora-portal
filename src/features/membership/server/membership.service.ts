import "server-only";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import type { Enrollment } from "../membership";
import { handleMembershipError } from "./membership.errors";
import type { MembershipRepository } from "./membership.repository.port";

export class MembershipService {
  constructor(private readonly repository: MembershipRepository) {}

  async getPlans() {
    try {
      return await this.repository.findMany();
    } catch (error) {
      return handleMembershipError(error, "โหลดแพ็กเกจไม่สำเร็จ");
    }
  }

  async getAccount(token: string) {
    try {
      return await this.repository.findAccount(token);
    } catch (error) {
      if (isWorkoraHttpError(error, 401)) return undefined;
      return handleMembershipError(error, "โหลดสิทธิ์สมาชิกไม่สำเร็จ");
    }
  }

  async enroll(token: string, request: Enrollment) {
    try {
      return await this.repository.enroll(token, request);
    } catch (error) {
      return handleMembershipError(error, "สมัครสมาชิกไม่สำเร็จ");
    }
  }
}
