import type { ContactInfo } from "../contact.schema";

export interface ContactRepository {
  findContactInfo(): Promise<ContactInfo | undefined>;
}
