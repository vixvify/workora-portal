import { AppRoutes } from "@/shared/routes/routes";
import type { AuthMode, AuthNotice } from "./auth";

export const AuthRoutes = {
  entry: (mode: AuthMode) => mode === "register" ? AppRoutes.register : AppRoutes.login,
  notice: (mode: AuthMode, notice: AuthNotice) => {
    const path = mode === "register" ? AppRoutes.register : AppRoutes.login;
    return `${path}?${new URLSearchParams({ auth: notice })}`;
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
