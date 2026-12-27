"use server";

import { redirect } from "next/navigation";
import { authService } from "@/container";
import { appErrorMessage, isAppError } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import type { AuthFormState, AuthMode } from "../auth";
import { AUTH_MESSAGES, AUTH_NOTICES } from "../auth.constants";
import { AuthRoutes } from "../auth.routes";
import {
  authFieldErrors,
  AuthModeSchema,
  getAuthDestination,
  LoginSchema,
  RegisterSchema,
} from "../auth.schema";
import {
  clearAuthSession,
  readAuthToken,
  setAuthSession,
} from "./auth-session";
import { authConfig } from "./auth.config";
import { startGoogleFlow } from "./google-flow";

export async function loginAction(input: unknown, next?: string): Promise<AuthFormState> {
  if (!authService)
    return { message: AUTH_MESSAGES.submit.unavailable };

  const result = LoginSchema.safeParse(input);
  if (!result.success) {
    return { fieldErrors: authFieldErrors(result.error) };
  }

  try {
    await setAuthSession(await authService.login(result.data));
  } catch (error) {
    return { message: appErrorMessage(error, AUTH_MESSAGES.submit.loginFailed) };
  }

  return { redirectTo: getAuthDestination(next) ?? AppRoutes.home };
}

export async function registerAction(input: unknown, next?: string): Promise<AuthFormState> {
  if (!authService)
    return { message: AUTH_MESSAGES.submit.unavailable };

  const result = RegisterSchema.safeParse(input);
  if (!result.success) {
    return { fieldErrors: authFieldErrors(result.error) };
  }

  const { name, email, password } = result.data;
  try {
    await authService.register({ name, email, password });
  } catch (error) {
    const message = appErrorMessage(error, AUTH_MESSAGES.submit.registerFailed);
    if (isAppError(error, 409)) return { fieldErrors: { email: message } };
    if (isAppError(error, 400) && error.code === "WEAK_PASSWORD")
      return { fieldErrors: { password: message } };
    return { message };
  }

  const destination = getAuthDestination(next);
  return { redirectTo: destination ? AppRoutes.loginFor(destination) : AppRoutes.login };
}

export async function startGoogleAction(requestedMode: string, destination?: string) {
  const mode = AuthModeSchema.safeParse(requestedMode).data ?? "login";
  const next = getAuthDestination(destination);
  const failed = AuthRoutes.googleSignInFailure(mode, next);
  if (!authService || !authConfig.googleRedirectUri) redirect(failed);

  const authorizationUrl = await prepareGoogleSignIn(authService, authConfig.googleRedirectUri, { mode, next }, failed);
  redirect(authorizationUrl);
}

async function prepareGoogleSignIn(
  service: NonNullable<typeof authService>,
  redirectUri: string,
  destination: { mode: AuthMode; next?: string },
  failed: string,
) {
  try {
    const { authorizationUrl, transaction, state } = await service.startGoogle(redirectUri);
    await startGoogleFlow({ ...destination, transaction, state });
    return authorizationUrl;
  } catch {
    redirect(failed);
  }
}

export async function logoutAction() {
  const token = await readAuthToken();
  if (authService && token) {
    try {
      await authService.logout(token);
    } catch (error) {
      return { message: appErrorMessage(error, AUTH_NOTICES["logout-failed"]) };
    }
  }
  await clearAuthSession();
  return {};
}
