import "server-only";
import { WorkoraHttpError } from "@/shared/lib/workora-http";
import type { AuthFormState } from "../auth";
import { AUTH_MESSAGES } from "../auth.constants";

export function hasNoAuthSession(error: unknown) {
  return error instanceof WorkoraHttpError && error.status === 401;
}

export function authFormError(
  error: unknown,
  mode: "login" | "register",
): Pick<AuthFormState, "message" | "fieldErrors"> {
  const fallback = mode === "login" ? AUTH_MESSAGES.submit.loginFailed : AUTH_MESSAGES.submit.registerFailed;
  if (!(error instanceof WorkoraHttpError)) return { message: fallback };

  if (error.statusCode === "RATE_LIMITED" || error.status === 429)
    return { message: AUTH_MESSAGES.submit.rateLimited };

  if (mode === "register" && (error.statusCode === "EMAIL_ALREADY_EXISTS" || error.status === 409)) {
    return { fieldErrors: { email: AUTH_MESSAGES.submit.emailAlreadyExists } };
  }
  return { message: fallback };
}
