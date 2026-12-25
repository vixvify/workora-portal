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
  const payload = response.headers.get("content-type")?.includes("json") ? await response.json() : undefined;
  return { status: response.status, payload, value: payload?.data };
}

async function register() {
  const email = `booking-${randomUUID()}@example.invalid`;
  const password = "temporary booking integration passphrase";
  const registered = await request("/api/auth/register", { method: "POST", body: { email, password, name: "Booking Test" } });
  assert.equal(registered.status, 201);
  assert.equal(registered.payload.success, true);
  const session = await request("/api/auth/login", { method: "POST", body: { email, password } });
  assert.equal(session.status, 200);
  assert.equal(session.payload.success, true);
  return session.value.token;
}

test("duplicate email registration returns an account conflict", { skip: !api }, async () => {
  const body = {
    email: `duplicate-${randomUUID()}@example.invalid`,
    password: "temporary booking integration passphrase",
    name: "Auth Test",
  };
  const attempts = await Promise.all([
    request("/api/auth/register", { method: "POST", body }),
    request("/api/auth/register", { method: "POST", body }),
  ]);
  assert.deepEqual(attempts.map(({ status }) => status).sort(), [201, 409]);
  assert.equal(attempts.find(({ status }) => status === 409).payload.statusCode, "EMAIL_ALREADY_EXISTS");
});

test("booking, payment, isolation, cancellation and slot release", { skip: !(api && spaceId && date) }, async () => {
  const first = await register();
  const second = await register();
  const availability = `/api/spaces/${spaceId}/availability?date=${date}`;
  const open = await request(availability);
  assert.equal(open.status, 200);
  const slot = open.value.find(({ status, available }) => status === "available" && available);
  assert.ok(slot, "The isolated fixture must contain a free future slot.");
  const input = { spaceId, date, startHour: slot.hour };
  const unauth = await request("/api/bookings");
  assert.equal(unauth.status, 401);
  assert.equal(unauth.payload.success, false);

  const attempts = await Promise.all([
    request("/api/bookings", { method: "POST", token: first, body: input }),
    request("/api/bookings", { method: "POST", token: second, body: input }),
  ]);
  assert.deepEqual(attempts.map(({ status }) => status).sort(), [201, 409]);
  const winning = attempts.find(({ status }) => status === 201).value;
  const conflict = attempts.find(({ status }) => status === 409).payload;
  assert.equal(conflict.success, false);
  assert.equal(conflict.statusCode, "SLOT_UNAVAILABLE");

  const [owner, other] = attempts[0].status === 201 ? [first, second] : [second, first];
  assert.equal(winning.status, "Confirmed");
  assert.equal(winning.paymentMethod, "Mock");
  assert.equal(winning.paymentStatus, "Success");
  assert.equal(winning.totalAmount, (await request(`/api/spaces/${spaceId}`)).value.hourlyPrice);
  assert.equal((await request(availability)).value.find(({ hour }) => hour === slot.hour).status, "booked");

  const endpoint = `/api/bookings/${winning.id}`;
  assert.equal((await request(endpoint, { token: owner })).status, 200);
  const privateBooking = await request(endpoint, { token: other });
  assert.equal(privateBooking.status, 404);
  assert.equal(privateBooking.payload.statusCode, "BOOKING_NOT_FOUND");
  assert.equal((await request(`${endpoint}/cancel`, { method: "POST", token: other })).status, 404);

  const ownerList = await request("/api/bookings?page=1&pageSize=20", { token: owner });
  assert.deepEqual(ownerList.value.items.map(({ id }) => id), [winning.id]);
  assert.equal(ownerList.value.pagination.page, 1);
  assert.equal(ownerList.value.pagination.totalItems, 1);
  assert.equal(ownerList.value.pagination.totalPages, 1);
  const lastPage = await request("/api/bookings?page=100000&pageSize=20", { token: owner });
  assert.equal(lastPage.value.pagination.page, 1);
  assert.deepEqual(lastPage.value.items.map(({ id }) => id), [winning.id]);

  const portal = process.env.WORKORA_TEST_PORTAL_URL;
  if (portal) {
    const historyPage = await fetch(new URL("/bookings?page=100000", portal), {
      headers: { Cookie: `workora_session=${owner}` },
      redirect: "manual",
      signal: AbortSignal.timeout(30000),
    });
    assert.equal(historyPage.status, 200, "Signed-in booking history must render.");
    const html = await historyPage.text();
    assert.ok(html.includes(winning.bookingNumber), "History must display the booking.");
    assert.doesNotMatch(html, /Functions cannot be passed directly to Client Components/);
  }

  const otherList = await request("/api/bookings?page=1&pageSize=20", { token: other });
  assert.deepEqual(otherList.value.items, []);
  assert.equal(otherList.value.pagination.totalItems, 0);
  const emptyPage = await request("/api/bookings?page=50", { token: other });
  assert.equal(emptyPage.value.pagination.page, 1);
  assert.equal(emptyPage.value.pagination.hasPreviousPage, false);

  const cancelled = await request(`${endpoint}/cancel`, { method: "POST", token: owner });
  assert.equal(cancelled.status, 200);
  assert.equal(cancelled.value.status, "Cancelled");
  assert.ok(cancelled.value.cancelledAt);
  const repeat = await request(`${endpoint}/cancel`, { method: "POST", token: owner });
  assert.equal(repeat.value.cancelledAt, cancelled.value.cancelledAt);
  assert.equal((await request(availability)).value.find(({ hour }) => hour === slot.hour).status, "available");
  assert.equal((await request("/api/bookings", { method: "POST", token: other, body: input })).status, 201);

  if (portal) {
    const logout = await request("/api/auth/logout", { method: "POST", token: owner });
    assert.equal(logout.status, 200);
    const historyPage = await fetch(new URL("/bookings", portal), {
      headers: { Cookie: `workora_session=${owner}` },
      redirect: "manual",
      signal: AbortSignal.timeout(30000),
    });
    assert.equal(historyPage.status, 307);
    assert.equal(historyPage.headers.get("location"), "/login?next=%2Fbookings");
  }
});
