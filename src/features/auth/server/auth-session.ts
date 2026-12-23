import "server-only";
import { cookies } from "next/headers";
import type { AuthSession } from "../auth";
import { AuthTokenSchema } from "../auth.schema";
import { authConfig } from "./auth.config";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: authConfig.secureCookies,
  path: "/",
} as const;

const sessionCookie = authConfig.secureCookies
  ? "__Host-workora_session"
  : "workora_session";

export async function readAuthToken() {
  const value = (await cookies()).get(sessionCookie)?.value;
  return AuthTokenSchema.safeParse(value).data;
}

export async function setAuthSession(session: AuthSession) {
  (await cookies()).set(sessionCookie, session.token, {
    ...cookieOptions,
    expires: new Date(session.expiresAt),
  });
}

export async function clearAuthSession() {
  (await cookies()).set(sessionCookie, "", { ...cookieOptions, maxAge: 0 });
}
