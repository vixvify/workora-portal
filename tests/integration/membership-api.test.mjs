import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";

const {
  WORKORA_TEST_API_URL: api,
  WORKORA_TEST_ADMIN_EMAIL: email,
  WORKORA_TEST_ADMIN_PASSWORD: password,
  WORKORA_TEST_DATE: date,
  WORKORA_TEST_ROOM_ID: spaceId,
  WORKORA_TEST_DESK_ID: deskId,
} = process.env;

async function call(path, token, body, expected = 200) {
  const response = await fetch(api + "/api/" + path, {
    method: body ? "POST" : "GET",
    headers: {
      ...(token && { Authorization: "Bearer " + token }),
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
  });
  const result = await response.json();
  if (expected) assert.equal(response.status, expected, path + " " + result.statusCode);
  return { ...result, status: response.status };
}

// Use only an isolated database. The test temporarily publishes a plan.
test("publish, enroll, protect benefits under concurrent bookings, and release on cancellation", {
  skip: !(api && email && password && date && spaceId && deskId),
}, async () => {
  const admin = (await call("auth/login", null, { email, password })).data.token;
  const login = { email: randomUUID() + "@example.invalid", password: "temporary customer passphrase" };
  await call("auth/register", null, { ...login, name: "Member Test" }, 201);
  const token = (await call("auth/login", null, login)).data.token;
  const path = "admin/content";
  await call(path, token, null, 403);
  await call("membership/me", null, null, 401);
  const original = (await call(path, admin)).data;
  const room = (await call("spaces/" + spaceId)).data;
  const plan = { id: randomUUID(), name: "Test Plan", description: "Test only",
    monthlyPrice: 899, deskDays: 1, meetingHours: 1, allBranches: false };
  const input = { ...original, plans: [...original.plans, plan] };
  await call(path, admin, { ...input, plans: [plan, plan] }, 400);
  const published = (await call(path, admin, input)).data;
  try {
    await call(path, admin, input, 409);
    assert.deepEqual((await call("membership/plans")).data.at(-1), plan);
    const enroll = { plan, branchId: room.branchId };
    await call("membership/enroll", token, { plan, branchId: null }, 400);
    await call("membership/enroll", token, { ...enroll, plan: { ...plan, monthlyPrice: 0 } }, 409);
    const attempts = await Promise.all([1, 2].map(() => call("membership/enroll", token, enroll, null)));
    assert.deepEqual(attempts.map((x) => x.status).sort(), [200, 409]);
  } finally {
    await call(path, admin, { ...original, revision: published.revision });
  }

  const account = async () => (await call("membership/me", token)).data.current;
  assert.equal((await account()).amountPaid, plan.monthlyPrice);
  assert.equal((await call("membership/me", admin)).data.current, null);
  const booking = { spaceId, date, startHour: 11, durationHours: 2 };
  const quote = async (body) => (await call("bookings/quote", token, body)).data;
  const otherBranch = (await call("spaces")).data.find((item) => item.branchId !== room.branchId && item.type === "desk");
  if (otherBranch) assert.equal((await quote({ ...booking, spaceId: otherBranch.id })).memberDiscount, 0);
  const roster = "admin/memberships?search=" + encodeURIComponent(login.email);
  await call(roster, token, null, 403);
  assert.equal((await call(roster, admin)).data.items[0].planName, plan.name);
  assert.equal((await call(roster + "&expired=true", admin)).data.pagination.totalItems, 0);
  const price = await quote(booking);
  assert.equal(price.totalAmount, room.hourlyPrice);
  assert.equal(price.memberDiscount, room.hourlyPrice);
  await call("bookings", token, { ...booking, expectedTotal: 0 }, 409);
  const attempts = await Promise.all([10, 14].map((startHour) =>
    call("bookings", token, { ...booking, startHour, expectedTotal: price.totalAmount }, null)));
  assert.deepEqual(attempts.map((x) => x.status).sort(), [201, 409]);
  const created = attempts.find((x) => x.status === 201).data;
  assert.equal(created.memberDiscount, price.memberDiscount);
  assert.equal((await account()).usedHours, 1);
  // Request a free interval whichever concurrent booking won.
  const freeHour = attempts[0].status === 201 ? 14 : 10;
  assert.equal((await quote({ ...booking, startHour: freeHour })).memberDiscount, 0);
  const cancel = async (id) => call("bookings/" + id + "/cancel", token, {});
  await cancel(created.id);
  assert.equal((await account()).usedHours, 0);
  const filtered = async (filter) => (await call("bookings?filter=" + filter, token)).data.pagination.totalItems;
  assert.equal(await filtered("Upcoming"), 0);
  assert.equal(await filtered("Cancelled"), 1);
  const desk = { ...booking, spaceId: deskId, durationHours: 1, expectedTotal: 0 };
  const morning = (await call("bookings", token, desk, 201)).data;
  const afternoon = (await call("bookings", token, { ...desk, startHour: 15 }, 201)).data;
  assert.equal((await account()).usedDays, 1);
  await cancel(morning.id);
  assert.equal((await account()).usedDays, 1);
  await cancel(afternoon.id);
  assert.equal((await account()).usedDays, 0);
});
