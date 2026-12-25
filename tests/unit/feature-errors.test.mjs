import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { registerHooks } from "node:module";
import path from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const srcRoot = path.resolve(import.meta.dirname, "../../src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier === "server-only") {
      return { url: "data:text/javascript,export{}", shortCircuit: true };
    }
    if (specifier.startsWith("@/")) {
      const target = path.join(srcRoot, specifier.slice(2) + ".ts");
      return nextResolve(pathToFileURL(target).href, context);
    }
    if (specifier.startsWith(".") && context.parentURL?.startsWith("file:")) {
      const target = new URL(specifier + ".ts", context.parentURL);
      if (existsSync(target)) return nextResolve(target.href, context);
    }
    return nextResolve(specifier, context);
  },
});

const { AppError } = await import("../../src/shared/errors/app.error.ts");
const { WorkoraHttpError } = await import("../../src/shared/errors/workora.error.ts");
const { handleAuthError } = await import("../../src/features/auth/server/auth.errors.ts");
const { handleBookingError } = await import("../../src/features/bookings/server/booking.errors.ts");

test("auth and booking turn Workora conflicts into the same AppError shape", () => {
  const conflicts = [
    [handleAuthError, "EMAIL_ALREADY_EXISTS", "อีเมล"],
    [handleBookingError, "SLOT_UNAVAILABLE", "ช่วงเวลา"],
  ];
  for (const [handleError, code, message] of conflicts) {
    const cause = new WorkoraHttpError(409, { statusCode: code });
    assert.throws(() => handleError(cause, "fallback"), (error) =>
      error instanceof AppError && error.status === 409 && error.code === code
        && error.cause === cause && error.message.includes(message),
    );
  }
});

test("both features preserve unexpected exceptions for the caller", () => {
  const cause = new TypeError("unexpected");
  for (const handleError of [handleAuthError, handleBookingError]) {
    assert.throws(() => handleError(cause, "fallback"), (error) => error === cause);
  }
});

test("booking preserves an unauthorized status without an API error code", () => {
  const cause = new WorkoraHttpError(401);
  assert.throws(() => handleBookingError(cause, "fallback"), (error) =>
    error instanceof AppError && error.status === 401
      && error.message === "fallback" && error.cause === cause,
  );
});
