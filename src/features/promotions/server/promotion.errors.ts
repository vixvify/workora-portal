import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { PROMOTION_MESSAGES } from "../promotion.constants";

export const handlePromotionError = createFeatureErrorHandler({
  CONTENT_UNAVAILABLE: PROMOTION_MESSAGES.loadFailed,
});
