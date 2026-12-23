import "server-only";
import type { ContactRepository } from "./contact.repository.port";

export class ContactService {
  constructor(private readonly repository: ContactRepository) {}

  getContactInfo() {
    return this.repository.findContactInfo();
  }
}
