import { AppRoutes } from "@/shared/routes/routes";
import type { AuthMode } from "./auth";

export const GOOGLE_NOTICE_PARAM = "google";

export const AuthRoutes = {
  registerFor: (next?: string) =>
    next
      ? `${AppRoutes.register}?${new URLSearchParams({ next })}`
      : AppRoutes.register,
  googleSignInFailure: (mode: AuthMode, next?: string) => {
    const path = mode === "register" ? AppRoutes.register : AppRoutes.login;
    const query = new URLSearchParams({
      [GOOGLE_NOTICE_PARAM]: "failed",
      ...(next ? { next } : {}),
    });
    return `${path}?${query}`;
  },
  googleSignInSuccess: (path: string) => {
    const url = new URL(path, "https://workora.invalid");
    url.searchParams.set(GOOGLE_NOTICE_PARAM, "success");
    return `${url.pathname}${url.search}${url.hash}`;
  },
  api: {
    register: "api/auth/register",
    login: "api/auth/login",
    session: "api/auth/session",
    logout: "api/auth/logout",
    googleStart: "api/auth/google/start",
    googleCallback: "api/auth/google/callback",
  },
} as const;
