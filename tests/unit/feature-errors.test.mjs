import assert from "node:assert/strict";
import { test } from "node:test";
import "./register-source.mjs";

const { AppError } = await import("../../src/shared/errors/app.error.ts");
const { WorkoraHttpError } =
  await import("../../src/shared/errors/workora.error.ts");
const { handleAuthError } =
  await import("../../src/features/auth/server/auth.errors.ts");
const { handleBookingError } =
  await import("../../src/features/bookings/server/booking.errors.ts");

test("auth and booking turn Workora conflicts into the same AppError shape", () => {
  const conflicts = [
    [handleAuthError, "EMAIL_ALREADY_EXISTS", "อีเมล"],
    [handleBookingError, "SLOT_UNAVAILABLE", "ช่วงเวลา"],
  ];
  for (const [handleError, code, message] of conflicts) {
    const cause = new WorkoraHttpError(409, { statusCode: code });
    assert.throws(
      () => handleError(cause, "fallback"),
      (error) =>
        error instanceof AppError &&
        error.status === 409 &&
        error.code === code &&
        error.cause === cause &&
        error.message.includes(message),
    );
  }
});

test("both features preserve unexpected exceptions for the caller", () => {
  const cause = new TypeError("unexpected");
  for (const handleError of [handleAuthError, handleBookingError]) {
    assert.throws(
      () => handleError(cause, "fallback"),
      (error) => error === cause,
    );
  }
});

test("booking preserves an unauthorized status without an API error code", () => {
  const cause = new WorkoraHttpError(401);
  assert.throws(
    () => handleBookingError(cause, "fallback"),
    (error) =>
      error instanceof AppError &&
      error.status === 401 &&
      error.message === "fallback" &&
      error.cause === cause,
  );
});

const { createServiceRequest } =
  await import("../../src/shared/lib/service-request.ts");
const { handleContactError, isContactUnavailable } =
  await import("../../src/features/contact/server/contact.errors.ts");
const { registrationFailure } =
  await import("../../src/features/auth/server/auth.errors.ts");

test("contact treats only missing configuration as empty", async () => {
  const request = createServiceRequest(handleContactError);
  const read = (code) =>
    request(
      "fallback",
      async () => {
        throw new WorkoraHttpError(503, { statusCode: code });
      },
      isContactUnavailable,
    );
  assert.equal(await read("CONTACT_UNAVAILABLE"), undefined);
  await assert.rejects(
    read("CONTENT_UNAVAILABLE"),
    (error) =>
      error instanceof AppError && error.code === "CONTENT_UNAVAILABLE",
  );
  await assert.rejects(
    read(undefined),
    (error) => error instanceof AppError && error.message === "fallback",
  );
});

test("all features translate known API errors and preserve their cause", async () => {
  for (const [dir, feature, code] of [
    ["admin", "admin", "STALE_UPDATE"],
    ["membership", "membership", "PLAN_CHANGED"],
    ["spaces", "space", "SPACE_NOT_FOUND"],
    ["branches", "branch", "BRANCH_NOT_FOUND"],
    ["promotions", "promotion", "CONTENT_UNAVAILABLE"],
    ["faq", "faq", "CONTENT_UNAVAILABLE"],
  ]) {
    const featureErrors = await import(
      `../../src/features/${dir}/server/${feature}.errors.ts`
    );
    const handle =
      featureErrors["handle" + feature[0].toUpperCase() + feature.slice(1) + "Error"];
    const request = createServiceRequest(handle);
    const cause = new WorkoraHttpError(409, {
      statusCode: code,
      message: "private internal message",
    });
    await assert.rejects(
      request("fallback", async () => {
        throw cause;
      }),
      (error) =>
        error instanceof AppError &&
        error.code === code &&
        error.cause === cause &&
        /[ก-๙]/.test(error.message),
    );
  }
});

test("unrelated conflicts do not flag the email field", () => {
  assert.deepEqual(registrationFailure(new AppError("message", 409, "OTHER")), {
    message: "message",
  });
  assert.deepEqual(
    registrationFailure(new AppError("duplicate", 409, "EMAIL_ALREADY_EXISTS")),
    { fieldErrors: { email: "duplicate" } },
  );
});
