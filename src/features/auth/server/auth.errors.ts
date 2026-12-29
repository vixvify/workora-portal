import "server-only";
import { isAppError, appErrorMessage } from "@/shared/errors/app.error";
import type { AuthFormState } from "../auth";
import { createFeatureErrorHandler } from "@/shared/errors/workora.error";
import { AUTH_MESSAGES, AUTH_NOTICES } from "../auth.constants";

export const handleAuthError = createFeatureErrorHandler({
  INVALID_CREDENTIALS: AUTH_MESSAGES.submit.loginFailed,
  GOOGLE_UNAVAILABLE: AUTH_NOTICES["google-failed"],
  GOOGLE_AUTH_FAILED: AUTH_NOTICES["google-failed"],
  RATE_LIMITED: AUTH_MESSAGES.submit.rateLimited,
  EMAIL_ALREADY_EXISTS: AUTH_MESSAGES.submit.emailAlreadyExists,
  WEAK_PASSWORD: AUTH_MESSAGES.password.accountIdentifier,
  429: AUTH_MESSAGES.submit.rateLimited,
});

export function registrationFailure(error: unknown): AuthFormState {
  const message = appErrorMessage(error, AUTH_MESSAGES.submit.registerFailed);
  if (isAppError(error, 409) && error.code === "EMAIL_ALREADY_EXISTS")
    return { fieldErrors: { email: message } };
  if (isAppError(error, 400) && error.code === "WEAK_PASSWORD")
    return { fieldErrors: { password: message } };
  return { message };
}
