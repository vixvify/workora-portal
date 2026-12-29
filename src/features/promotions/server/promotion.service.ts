import "server-only";
import { createServiceRequest } from "@/shared/lib/service-request";
import { handlePromotionError } from "./promotion.errors";
import { PROMOTION_MESSAGES } from "../promotion.constants";
import type { PromotionRepository } from "./promotion.repository.port";

const request = createServiceRequest(handlePromotionError);

export class PromotionService {
  constructor(private readonly repository: PromotionRepository) {}

  getPromotions() {
    return request(PROMOTION_MESSAGES.loadFailed, () =>
      this.repository.findMany(),
    );
  }
}
