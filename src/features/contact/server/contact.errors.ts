import "server-only";
import { WorkoraHttpError } from "@/shared/errors/workora.error";

export function isContactUnavailable(error: unknown) {
  return error instanceof WorkoraHttpError
    && (error.statusCode === "CONTACT_UNAVAILABLE" || error.status === 503);
}
