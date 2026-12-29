import "server-only";
import {
  createFeatureErrorHandler,
  isWorkoraHttpError,
} from "@/shared/errors/workora.error";
import { CONTACT_MESSAGES } from "../contact.constants";
export function isContactUnavailable(error: unknown) {
  return (
    isWorkoraHttpError(error, 503) && error.statusCode === "CONTACT_UNAVAILABLE"
  );
}
export const handleContactError = createFeatureErrorHandler({
  CONTENT_UNAVAILABLE: CONTACT_MESSAGES.loadFailed,
});
