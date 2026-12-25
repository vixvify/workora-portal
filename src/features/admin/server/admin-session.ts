import "server-only";
import { cache } from "react";
import { notFound, redirect } from "next/navigation";
import { authService } from "@/container";
import { readAuthToken } from "@/features/auth/server/auth-session";
import { AppRoutes } from "@/shared/routes/routes";
import { AdminRoutes } from "../admin.routes";

export const requireAdmin = cache(async () => {
  const token = await readAuthToken();
  if (!token || !authService) redirect(AppRoutes.loginFor(AdminRoutes.home));
  const user = await authService.getSessionUser(token);
  if (!user) redirect(AppRoutes.loginFor(AdminRoutes.home));
  if (user.role !== "Admin") notFound();
  return { token, user };
});
