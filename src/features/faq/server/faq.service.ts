import "server-only";
import type { FaqRepository } from "./faq.repository.port";

export class FaqService {
  constructor(private readonly repository: FaqRepository) {}

  getQuestions() {
    return this.repository.findMany();
  }
}
