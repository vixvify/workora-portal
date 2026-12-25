import "server-only";
import { handleWorkoraError } from "@/shared/errors/workora.error";
import { AUTH_MESSAGES } from "../auth.constants";

const messages = {
  RATE_LIMITED: AUTH_MESSAGES.submit.rateLimited,
  EMAIL_ALREADY_EXISTS: AUTH_MESSAGES.submit.emailAlreadyExists,
  WEAK_PASSWORD: AUTH_MESSAGES.password.accountIdentifier,
  429: AUTH_MESSAGES.submit.rateLimited,
  409: AUTH_MESSAGES.submit.emailAlreadyExists,
};

export function handleAuthError(error: unknown, fallback: string): never {
  return handleWorkoraError(error, fallback, messages);
}
