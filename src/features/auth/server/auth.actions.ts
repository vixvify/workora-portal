"use server";

import { redirect } from "next/navigation";
import { parseForm } from "@/shared/lib/validation";
import { authService } from "@/container";
import { appErrorMessage, isAppError } from "@/shared/errors/app.error";
import { AppRoutes } from "@/shared/routes/routes";
import type { AuthFormState, AuthMode } from "../auth";
import { AUTH_MESSAGES } from "../auth.constants";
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

function getFormText(form: FormData, name: string, maxLength: number) {
  const value = form.get(name);
  return typeof value === "string" ? value.slice(0, maxLength) : "";
}

export async function loginAction(
  _previous: AuthFormState,
  form: FormData,
): Promise<AuthFormState> {
  const values = { email: getFormText(form, "email", 254) };
  if (!authService)
    return { ...values, message: AUTH_MESSAGES.submit.unavailable };

  const result = parseForm(LoginSchema, form);
  if (!result.success) {
    return { ...values, fieldErrors: authFieldErrors(result.error) };
  }

  try {
    await setAuthSession(await authService.login(result.data));
  } catch (error) {
    return { ...values, message: appErrorMessage(error, AUTH_MESSAGES.submit.loginFailed) };
  }

  redirect(getAuthDestination(form.get("next")) ?? AppRoutes.home);
}

export async function registerAction(
  _previous: AuthFormState,
  form: FormData,
): Promise<AuthFormState> {
  const values = {
    email: getFormText(form, "email", 254),
    name: getFormText(form, "name", 100),
  };
  if (!authService)
    return { ...values, message: AUTH_MESSAGES.submit.unavailable };

  const result = parseForm(RegisterSchema, form);
  if (!result.success) {
    return { ...values, fieldErrors: authFieldErrors(result.error) };
  }

  const { name, email, password } = result.data;
  try {
    await authService.register({ name, email, password });
  } catch (error) {
    const message = appErrorMessage(error, AUTH_MESSAGES.submit.registerFailed);
    if (isAppError(error, 409)) return { ...values, fieldErrors: { email: message } };
    if (isAppError(error, 400) && error.code === "WEAK_PASSWORD")
      return { ...values, fieldErrors: { password: message } };
    return { ...values, message };
  }

  redirect(
    AuthRoutes.notice(
      "login",
      "registered",
      getAuthDestination(form.get("next")),
    ),
  );
}

export async function startGoogleAction(requestedMode: string, form: FormData) {
  const mode = AuthModeSchema.safeParse(requestedMode).data ?? "login";
  const next = getAuthDestination(form.get("next"));
  const failed = AuthRoutes.notice(mode, "google-failed", next);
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
    } catch {
      redirect(AuthRoutes.notice("login", "logout-failed"));
    }
  }
  await clearAuthSession();
  redirect(AppRoutes.login);
}
