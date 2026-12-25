import "server-only";
import { isContactUnavailable } from "./contact.errors";
import type { ContactRepository } from "./contact.repository.port";

export class ContactService {
  constructor(private readonly repository: ContactRepository) {}

  async getContactInfo() {
    try {
      return await this.repository.findContactInfo();
    } catch (error) {
      if (isContactUnavailable(error)) return undefined;
      throw error;
    }
  }
}
