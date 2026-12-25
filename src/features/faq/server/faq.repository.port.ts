import type { Faq } from "../faq";

export interface FaqRepository {
  findMany(): Promise<readonly Faq[]>;
}
