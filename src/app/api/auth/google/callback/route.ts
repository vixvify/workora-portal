import type { NextRequest } from "next/server";
import { authService } from "@/container";
import { AuthRoutes } from "@/features/auth/auth.routes";
import {
  getAuthDestination,
  GoogleCallbackSchema,
} from "@/features/auth/auth.schema";
import { setAuthSession } from "@/features/auth/server/auth-session";
import { authConfig } from "@/features/auth/server/auth.config";
import { takeGoogleFlow } from "@/features/auth/server/google-flow";
import { AppRoutes } from "@/shared/routes/routes";

function redirectTo(location: string) {
  return new Response(null, {
    status: 303,
    headers: {
      Location: location,
      "Cache-Control": "no-store",
      "Referrer-Policy": "no-referrer",
    },
  });
}

export async function GET(request: NextRequest) {
  const flow = await takeGoogleFlow();
  const next = getAuthDestination(flow?.next);
  const failed = AuthRoutes.googleSignInFailure(flow?.mode ?? "login", next);
  if (!authService || !flow || !authConfig.googleRedirectUri)
    return redirectTo(failed);

  const query = request.nextUrl.searchParams;
  const result = GoogleCallbackSchema.safeParse({
    code: query.get("code"),
    state: query.get("state"),
  });
  if (!result.success || query.has("error")) return redirectTo(failed);

  try {
    const session = await authService.completeGoogle(
      result.data,
      flow,
      authConfig.googleRedirectUri,
    );
    await setAuthSession(session);
    return redirectTo(AuthRoutes.googleSignInSuccess(next ?? AppRoutes.home));
  } catch {
    return redirectTo(failed);
  }
}
