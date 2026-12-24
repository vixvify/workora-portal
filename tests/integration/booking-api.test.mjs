import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import process from "node:process";
import test from "node:test";

const { WORKORA_TEST_API_URL: api, WORKORA_TEST_SPACE_ID: spaceId, WORKORA_TEST_DATE: date } = process.env;

async function request(path, { method = "GET", token, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers["Content-Type"] = "application/json";
  const response = await fetch(new URL(path, api), {
    method, headers, body: body && JSON.stringify(body), signal: AbortSignal.timeout(10000),
  });
  const value = response.headers.get("content-type")?.includes("json") ? await response.json() : undefined;
  return { status: response.status, value };
}

async function register() {
  const email = `booking-${randomUUID()}@example.invalid`;
  const password = "temporary booking integration passphrase";
  const registered = await request("/api/auth/register", { method: "POST", body: { email, password, name: "Booking Test" } });
  assert.equal(registered.status, 201);
  const session = await request("/api/auth/login", { method: "POST", body: { email, password } });
  assert.equal(session.status, 200);
  return session.value.token;
}

test("booking, payment, isolation, cancellation and slot release", { skip: !(api && spaceId && date) }, async () => {
  const first = await register();
  const second = await register();
  const availability = `/api/spaces/${spaceId}/availability?date=${date}`;
  const open = await request(availability);
  assert.equal(open.status, 200);
  const slot = open.value.find(({ status, available }) => status === "available" && available);
  assert.ok(slot, "The isolated fixture must contain a free future slot.");
  const input = { spaceId, date, startHour: slot.hour };
  assert.equal((await request("/api/bookings")).status, 401);

  const attempts = await Promise.all([
    request("/api/bookings", { method: "POST", token: first, body: input }),
    request("/api/bookings", { method: "POST", token: second, body: input }),
  ]);
  assert.deepEqual(attempts.map(({ status }) => status).sort(), [201, 409]);
  const winning = attempts.find(({ status }) => status === 201).value;
  const [owner, other] = attempts[0].status === 201 ? [first, second] : [second, first];
  assert.equal(winning.status, "Confirmed");
  assert.equal(winning.paymentMethod, "Mock");
  assert.equal(winning.paymentStatus, "Success");
  assert.equal(winning.totalAmount, (await request(`/api/spaces/${spaceId}`)).value.hourlyPrice);
  assert.equal((await request(availability)).value.find(({ hour }) => hour === slot.hour).status, "booked");

  const endpoint = `/api/bookings/${winning.id}`;
  assert.equal((await request(endpoint, { token: owner })).status, 200);
  assert.equal((await request(endpoint, { token: other })).status, 404);
  assert.equal((await request(`${endpoint}/cancel`, { method: "POST", token: other })).status, 404);
  assert.deepEqual((await request("/api/bookings", { token: owner })).value.map(({ id }) => id), [winning.id]);
  assert.deepEqual((await request("/api/bookings", { token: other })).value, []);

  const cancelled = await request(`${endpoint}/cancel`, { method: "POST", token: owner });
  assert.equal(cancelled.status, 200);
  assert.equal(cancelled.value.status, "Cancelled");
  assert.ok(cancelled.value.cancelledAt);
  const repeat = await request(`${endpoint}/cancel`, { method: "POST", token: owner });
  assert.equal(repeat.value.cancelledAt, cancelled.value.cancelledAt);
  assert.equal((await request(availability)).value.find(({ hour }) => hour === slot.hour).status, "available");
  assert.equal((await request("/api/bookings", { method: "POST", token: other, body: input })).status, 201);
});
