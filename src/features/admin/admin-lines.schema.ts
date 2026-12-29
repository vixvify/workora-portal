import { z } from "zod";
import { ADMIN_MESSAGES } from "./admin.constants";

export function adminLines(maxLength: number, maxLines = 30) {
  return z
    .string()
    .transform((value) =>
      value
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean),
    )
    .refine(
      (lines) => lines.every((line) => line.length <= maxLength),
      ADMIN_MESSAGES.lineLength(maxLength),
    )
    .refine(
      (lines) => lines.length <= maxLines,
      ADMIN_MESSAGES.lineCount(maxLines),
    );
}
