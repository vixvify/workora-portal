import "server-only";

export const runtimeConfig = {
  workoraApiUrl: process.env.WORKORA_API_URL?.trim() || undefined,
  portalUrl: process.env.WORKORA_PORTAL_URL?.trim() || undefined,
  isProduction: process.env.NODE_ENV === "production",
};
