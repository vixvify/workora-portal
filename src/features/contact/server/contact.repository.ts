import "server-only";
import { WorkoraHttpError, type WorkoraHttp } from "@/shared/lib/workora-http";
import { ContactInfoSchema } from "../contact.schema";
import type { ContactRepository } from "./contact.repository.port";

export class ContactRepositoryImpl implements ContactRepository {
  constructor(private readonly http: WorkoraHttp) {}

  async findContactInfo() {
    try {
      return await this.http.read("api/contact", ContactInfoSchema);
    } catch (error) {
      if (error instanceof WorkoraHttpError && error.status === 503) return undefined;
      throw error;
    }
  }
}
