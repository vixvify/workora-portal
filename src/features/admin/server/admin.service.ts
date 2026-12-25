import "server-only";
import { isWorkoraHttpError } from "@/shared/errors/workora.error";
import type { BranchInput, SpaceInput } from "../admin";
import { handleAdminError } from "./admin.errors";
import type { AdminRepository } from "./admin.repository.port";

export class AdminService {
  constructor(private readonly repository: AdminRepository) {}

  getBranches(token: string) {
    return this.read(() => this.repository.findBranches(token));
  }
  async getBranch(token: string, id: string) {
    try {
      return await this.repository.findBranch(token, id);
    } catch (error) {
      if (isWorkoraHttpError(error, 404)) return undefined;
      return handleAdminError(error, "โหลดข้อมูลหลังบ้านไม่สำเร็จ");
    }
  }
  getSpaces(token: string, branch?: string) {
    return this.read(() => this.repository.findSpaces(token, branch));
  }
  async getSpace(token: string, id: string) {
    try {
      return await this.repository.findSpace(token, id);
    } catch (error) {
      if (isWorkoraHttpError(error, 404)) return undefined;
      return handleAdminError(error, "โหลดข้อมูลหลังบ้านไม่สำเร็จ");
    }
  }
  getBookings(token: string, page: number, branch?: string, date?: string) {
    return this.read(() => this.repository.findBookings(token, page, branch, date));
  }

  async saveBranch(token: string, id: string | undefined, input: BranchInput, image?: File) {
    try {
      return await this.repository.saveBranch(token, id, input, image);
    } catch (error) {
      return handleAdminError(error, "บันทึกสาขาไม่สำเร็จ");
    }
  }

  async saveSpace(token: string, id: string | undefined, input: SpaceInput, image?: File) {
    try {
      return await this.repository.saveSpace(token, id, input, image);
    } catch (error) {
      return handleAdminError(error, "บันทึกพื้นที่ไม่สำเร็จ");
    }
  }

  private async read<T>(operation: () => Promise<T>) {
    try {
      return await operation();
    } catch (error) {
      return handleAdminError(error, "โหลดข้อมูลหลังบ้านไม่สำเร็จ");
    }
  }
}
