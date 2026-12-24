import assert from "node:assert/strict";
import { test } from "node:test";
import { consecutiveBookingHours } from "../../src/features/bookings/booking-hours.ts";

test("offers only the consecutive hours starting at the selected slot", () => {
  const hours = [9, 10, 12, 13, 14];
  assert.equal(consecutiveBookingHours(hours, 9), 2);
  assert.equal(consecutiveBookingHours(hours, 10), 1);
  assert.equal(consecutiveBookingHours(hours, 11), 0);
  assert.equal(consecutiveBookingHours(hours, 12), 3);
});

test("stops at midnight and handles an empty schedule", () => {
  assert.equal(consecutiveBookingHours([22, 23], 22), 2);
  assert.equal(consecutiveBookingHours([], 9), 0);
});
