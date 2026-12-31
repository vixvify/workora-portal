import assert from "node:assert/strict";
import { test } from "node:test";
import "./register-source.mjs";

const { MembershipService } = await import(
  "../../src/features/membership/server/membership.service.ts"
);
const { WorkoraHttpError } = await import("../../src/shared/errors/workora.error.ts");
const { AppError } = await import("../../src/shared/errors/app.error.ts");
const { MEMBERSHIP_MESSAGES } = await import(
  "../../src/features/membership/membership.constants.ts"
);

test("enrollment forwards the selected plan and translates stale plan conflicts", async () => {
  const selection = { plan: { name: "Flex" }, branchId: null };
  const cause = new WorkoraHttpError(409, { statusCode: "PLAN_CHANGED" });
  const service = new MembershipService({
    async enroll(token, input) {
      assert.equal(token, "session");
      assert.equal(input, selection);
      throw cause;
    },
  });

  await assert.rejects(service.enroll("session", selection), (error) =>
    error instanceof AppError && error.cause === cause &&
    error.message === MEMBERSHIP_MESSAGES.changed && error.status === 409,
  );
});
