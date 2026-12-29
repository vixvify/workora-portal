import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleContactError, isContactUnavailable } from "./contact.errors";
import { CONTACT_MESSAGES } from "../contact.constants";
import type { ContactRepository } from "./contact.repository.port";

const request = createServiceRequest(handleContactError);

export class ContactService {
  constructor(private readonly repository: ContactRepository) {}

  getContactInfo() {
    return request(
      CONTACT_MESSAGES.loadFailed,
      () => this.repository.findContactInfo(),
      isContactUnavailable,
    );
  }
}
