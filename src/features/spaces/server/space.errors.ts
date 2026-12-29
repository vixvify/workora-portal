import "server-only";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { SPACE_MESSAGES } from "../space.constants";

export const handleSpaceError = createFeatureErrorHandler({
  SPACE_NOT_FOUND: SPACE_MESSAGES.notFound,
  VALIDATION_ERROR: SPACE_MESSAGES.invalid,
});
