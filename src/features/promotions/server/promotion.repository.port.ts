import type { Promotion } from "../promotion.schema";

export interface PromotionRepository {
  findMany(): Promise<readonly Promotion[]>;
}
