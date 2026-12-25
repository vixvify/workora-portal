import assert from "node:assert/strict";
import { registerHooks } from "node:module";
import path from "node:path";
import { test } from "node:test";
import { pathToFileURL } from "node:url";

const srcRoot = path.resolve(import.meta.dirname, "../../src");

registerHooks({
  resolve(specifier, context, nextResolve) {
    if (specifier.startsWith("@/")) {
      const target = path.join(srcRoot, specifier.slice(2));
      return nextResolve(`${pathToFileURL(target).href}.ts`, context);
    }
    if (specifier === "../booking" && context.parentURL?.endsWith("/booking.factory.ts")) {
      return nextResolve("../booking.ts", context);
    }
    return nextResolve(specifier, context);
  },
});

const { createBookingHistory } = await import(
  "../../src/features/bookings/server/booking.factory.ts"
);

test("createBookingHistory preserves server pagination metadata and maps payment status", () => {
  const now = Date.parse("2026-12-24T06:00:00Z");
  const result = createBookingHistory(
    {
      items: [
        {
          id: "00000000-0000-4000-8000-000000000001",
          bookingNumber: "WK-001",
          spaceId: "00000000-0000-4000-8000-000000000010",
          spaceName: "Desk A1",
          branchName: "Asok",
          startAt: "2026-12-24T08:00:00Z",
          endAt: "2026-12-24T10:00:00Z",
          totalAmount: 400,
          status: "Confirmed",
          cancelledAt: null,
          paymentMethod: "Mock",
          paymentStatus: "Success",
        },
        {
          id: "00000000-0000-4000-8000-000000000002",
          bookingNumber: "WK-002",
          spaceId: "00000000-0000-4000-8000-000000000011",
          spaceName: "Meeting Room B",
          branchName: "Siam",
          startAt: "2026-12-24T04:00:00Z",
          endAt: "2026-12-24T05:00:00Z",
          totalAmount: 900,
          status: "Confirmed",
          cancelledAt: null,
          paymentMethod: "PromptPay",
          paymentStatus: "Pending",
        },
      ],
      pagination: {
        page: 1,
        pageSize: 20,
        totalItems: 25,
        totalPages: 2,
        hasNextPage: true,
        hasPreviousPage: false,
      },
    },
    now,
  );

  assert.deepEqual(result.pagination, {
    page: 1,
    pageSize: 20,
    totalItems: 25,
    totalPages: 2,
    hasNextPage: true,
    hasPreviousPage: false,
  });
  assert.equal(result.bookings[0].isPaid, true);
  assert.equal(result.bookings[0].canCancel, true);
  assert.equal(result.bookings[1].isPaid, false);
  assert.equal(result.bookings[1].canCancel, false);
});
