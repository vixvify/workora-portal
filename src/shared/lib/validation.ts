import { z } from "zod";

export const PublicIdSchema = z.string().regex(/^[a-z0-9-]+$/);

export function firstSearchParam(value: unknown): string | undefined {
  const param: unknown = Array.isArray(value) ? value[0] : value;
  return typeof param === "string" ? param : undefined;
}
