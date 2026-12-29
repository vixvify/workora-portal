import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { ADMIN_MESSAGES } from "../admin.constants";

export const handleAdminError = createFeatureErrorHandler({
  401: ADMIN_MESSAGES.unauthorized,
  403: ADMIN_MESSAGES.forbidden,
  ADMIN_RECORD_NOT_FOUND: ADMIN_MESSAGES.notFound,
  VALIDATION_ERROR: ADMIN_MESSAGES.invalid,
  SPACE_NAME_EXISTS: ADMIN_MESSAGES.duplicateSpace,
  STALE_UPDATE: ADMIN_MESSAGES.stale,
  IMAGE_UNAVAILABLE: ADMIN_MESSAGES.imageUnavailable,
  CONTENT_UNAVAILABLE: ADMIN_MESSAGES.contentUnavailable,
});
