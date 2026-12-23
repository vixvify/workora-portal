import "server-only";
import type { PromotionRepository } from "./promotion.repository.port";

export class PromotionService {
  constructor(private readonly repository: PromotionRepository) {}

  getPromotions() {
    return this.repository.findMany();
  }
}
