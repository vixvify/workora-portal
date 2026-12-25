import "server-only";
import { runtimeConfig } from "@/shared/config/runtime";
import { TrustedAuthUrlSchema } from "@/shared/config/runtime.schema";
import { AppRoutes } from "@/shared/routes/routes";

const portal = TrustedAuthUrlSchema.safeParse(runtimeConfig.portalUrl).data;

export const authConfig = {
  apiEnabled: TrustedAuthUrlSchema.safeParse(runtimeConfig.workoraApiUrl).success,
  googleRedirectUri: portal && new URL(AppRoutes.googleCallback, portal).href,
  secureCookies: portal
    ? portal.protocol === "https:"
    : runtimeConfig.isProduction,
};
