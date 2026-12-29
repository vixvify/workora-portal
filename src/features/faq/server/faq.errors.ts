import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { FAQ_MESSAGES } from "../faq.constants";

export const handleFaqError = createFeatureErrorHandler({
  CONTENT_UNAVAILABLE: FAQ_MESSAGES.loadFailed,
});
