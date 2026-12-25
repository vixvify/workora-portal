import "server-only";
import type { WorkoraHttp } from "@/shared/lib/workora-http";
import { ContactInfoSchema } from "../contact.schema";
import type { ContactRepository } from "./contact.repository.port";

export class ContactRepositoryImpl implements ContactRepository {
  constructor(private readonly http: WorkoraHttp) {}

  findContactInfo() {
    return this.http.read("api/contact", ContactInfoSchema);
  }
}
