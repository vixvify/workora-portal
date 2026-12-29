import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handleFaqError } from "./faq.errors";
import { FAQ_MESSAGES } from "../faq.constants";
import type { FaqRepository } from "./faq.repository.port";

const request = createServiceRequest(handleFaqError);

export class FaqService {
  constructor(private readonly repository: FaqRepository) {}

  getQuestions() {
    return request(FAQ_MESSAGES.loadFailed, () => this.repository.findMany());
  }
}
