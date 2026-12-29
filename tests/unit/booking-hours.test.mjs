import assert from "node:assert/strict";
import { test } from "node:test";
import {
  bookingDefaults,
  consecutiveBookingHours,
} from "../../src/features/bookings/booking-hours.ts";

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

test("prefill never shifts an explicitly requested hour or shortens a stale booking", () => {
  const hours = [0, 1, 3, 4, 5];
  assert.deepEqual(bookingDefaults(hours, 0, 2), {
    startHour: "0",
    durationHours: "2",
    unavailable: false,
  });
  assert.deepEqual(bookingDefaults(hours, 1, 2), {
    startHour: "1",
    durationHours: "",
    unavailable: true,
  });
  assert.deepEqual(bookingDefaults(hours, 2, 2), {
    startHour: "",
    durationHours: "",
    unavailable: true,
  });
  assert.deepEqual(bookingDefaults(hours, undefined, 3), {
    startHour: "3",
    durationHours: "3",
    unavailable: false,
  });
});
