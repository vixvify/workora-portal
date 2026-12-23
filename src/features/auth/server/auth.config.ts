import "server-only";
import { runtimeConfig } from "@/shared/config/runtime";
import { AppRoutes } from "@/shared/routes/routes";

function trustedUrl(value?: string) {
  if (!value) return undefined;

  try {
    const url = new URL(value);
    const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    if (url.protocol !== "https:" && !(url.protocol === "http:" && local))
      return undefined;
    if (url.username || url.password || url.search || url.hash)
      return undefined;
    return url;
  } catch {
    return undefined;
  }
}

const portal = trustedUrl(runtimeConfig.portalUrl);

export const authConfig = {
  apiEnabled: Boolean(trustedUrl(runtimeConfig.workoraApiUrl)),
  googleRedirectUri: portal && new URL(AppRoutes.googleCallback, portal).href,
  secureCookies: portal
    ? portal.protocol === "https:"
    : runtimeConfig.isProduction,
};
