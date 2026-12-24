import { AppRoutes } from "@/shared/routes/routes";
import type { AuthMode, AuthNotice } from "./auth";

export const AuthRoutes = {
  registerFor: (next?: string) =>
    next
      ? `${AppRoutes.register}?${new URLSearchParams({ next })}`
      : AppRoutes.register,
  notice: (mode: AuthMode, notice: AuthNotice, next?: string) => {
    const path = mode === "register" ? AppRoutes.register : AppRoutes.login;
    return `${path}?${new URLSearchParams({ auth: notice, ...(next ? { next } : {}) })}`;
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
