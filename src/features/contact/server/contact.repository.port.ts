import type { ContactInfo } from "../contact";

export interface ContactRepository {
  findContactInfo(): Promise<ContactInfo>;
}
