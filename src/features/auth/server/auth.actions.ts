"use server";

import { redirect } from "next/navigation";
import type { z } from "zod";
import { authService } from "@/container";
import { authFormError } from "./auth.errors";
import { AppRoutes } from "@/shared/routes/routes";
import type { AuthField, AuthFieldErrors, AuthFormState } from "../auth";
import { AUTH_MESSAGES } from "../auth.constants";
import { AuthRoutes } from "../auth.routes";
import {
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

function toFieldErrors(issues: readonly z.core.$ZodIssue[]): AuthFieldErrors {
  const fieldErrors: AuthFieldErrors = {};
  for (const issue of issues) {
    const key = issue.path[0];
    if (
      (key === "name" ||
        key === "email" ||
        key === "password" ||
        key === "confirmPassword") &&
      !fieldErrors[key as AuthField]
    ) {
      fieldErrors[key as AuthField] = issue.message;
    }
  }
  return fieldErrors;
}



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

  const result = LoginSchema.safeParse({
    email: form.get("email"),
    password: form.get("password"),
  });
  if (!result.success) {
    return { ...values, fieldErrors: toFieldErrors(result.error.issues) };
  }

  try {
    await setAuthSession(await authService.login(result.data));
  } catch (error) {
    return { ...values, ...authFormError(error, "login") };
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

  const result = RegisterSchema.safeParse({
    name: form.get("name"),
    email: form.get("email"),
    password: form.get("password"),
    confirmPassword: form.get("confirmPassword"),
  });
  if (!result.success) {
    return { ...values, fieldErrors: toFieldErrors(result.error.issues) };
  }

  const { name, email, password } = result.data;
  try {
    await authService.register({ name, email, password });
  } catch (error) {
    return { ...values, ...authFormError(error, "register") };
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

  let authorizationUrl: string;
  try {
    const start = await authService.startGoogle(authConfig.googleRedirectUri);
    await startGoogleFlow({
      mode,
      transaction: start.transaction,
      state: start.state,
      next,
    });
    authorizationUrl = start.authorizationUrl;
  } catch {
    redirect(failed);
  }

  redirect(authorizationUrl);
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
