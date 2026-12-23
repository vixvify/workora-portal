import type { Faq } from "../faq.schema";

export interface FaqRepository {
  findMany(): Promise<readonly Faq[]>;
}
