import { z } from "zod";

export const HttpBaseUrlSchema = z.url({ protocol: /^https?$/ })
  .transform((value) => new URL(value))
  .refine((url) => !url.username && !url.password && !url.search && !url.hash,
    "Expected an HTTP(S) base URL without credentials, query, or fragment.");

export const TrustedAuthUrlSchema = HttpBaseUrlSchema.refine(
  (url) => url.protocol === "https:" ||
    ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname),
  "Authentication requires HTTPS or a loopback URL.",
);
