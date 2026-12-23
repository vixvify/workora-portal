import "server-only";
import { cookies } from "next/headers";
import type { z } from "zod";
import { GOOGLE_FLOW_MAX_AGE } from "../auth.constants";
import { GoogleFlowCookieSchema } from "../auth.schema";
import { authConfig } from "./auth.config";

const cookieOptions = {
  httpOnly: true,
  sameSite: "lax",
  secure: authConfig.secureCookies,
  path: "/",
} as const;

const flowCookie = authConfig.secureCookies
  ? "__Host-workora_google"
  : "workora_google";

export async function startGoogleFlow(
  flow: z.infer<typeof GoogleFlowCookieSchema>,
) {
  (await cookies()).set(flowCookie, JSON.stringify(flow), {
    ...cookieOptions,
    maxAge: GOOGLE_FLOW_MAX_AGE,
  });
}

export async function takeGoogleFlow() {
  const jar = await cookies();
  const value = jar.get(flowCookie)?.value;
  if (!value) return undefined;

  jar.set(flowCookie, "", { ...cookieOptions, maxAge: 0 });
  try {
    return GoogleFlowCookieSchema.safeParse(JSON.parse(value)).data;
  } catch {
    return undefined;
  }
}
