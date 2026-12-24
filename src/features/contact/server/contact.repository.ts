import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { isContactUnavailable } from "./contact.errors";
import { ContactInfoSchema } from "../contact.schema";
import type { ContactRepository } from "./contact.repository.port";

export class ContactRepositoryImpl implements ContactRepository {
  constructor(private readonly http: WorkoraHttp) {}

  async findContactInfo() {
    try {
      return await this.http.read("api/contact", ContactInfoSchema);
    } catch (error) {
      if (isContactUnavailable(error)) return undefined;
      throw error;
    }
  }
}
