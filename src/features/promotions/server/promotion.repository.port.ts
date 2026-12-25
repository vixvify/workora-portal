import type { Promotion } from "../promotion";

export interface PromotionRepository {
  findMany(): Promise<readonly Promotion[]>;
}
