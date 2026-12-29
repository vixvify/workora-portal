import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import process from "node:process";
import test from "node:test";

const {
  WORKORA_TEST_API_URL: api,
  WORKORA_TEST_SPACE_ID: spaceId,
  WORKORA_TEST_DATE: date,
} = process.env;

async function request(path, { method = "GET", token, body } = {}) {
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (body) headers["Content-Type"] = "application/json";
  const response = await fetch(new URL(path, api), {
    method,
    headers,
    body: body && JSON.stringify(body),
    signal: AbortSignal.timeout(10000),
  });
  const payload = response.headers.get("content-type")?.includes("json")
    ? await response.json()
    : undefined;
  return { status: response.status, payload, value: payload?.data };
}

async function register() {
  const email = `booking-${randomUUID()}@example.invalid`;
  const password = "temporary booking integration passphrase";
  const registered = await request("/api/auth/register", {
    method: "POST",
    body: { email, password, name: "Booking Test" },
  });
  assert.equal(registered.status, 201);
  assert.equal(registered.payload.success, true);
  const session = await request("/api/auth/login", {
    method: "POST",
    body: { email, password },
  });
  assert.equal(session.status, 200);
  assert.equal(session.payload.success, true);
  return session.value.token;
}

test(
  "registration enforces the credential policy and login rejects invalid credentials",
  { skip: !api },
  async () => {
    const localPart = "account-" + randomUUID();
    const email = localPart + "@example.invalid";
    const name = "Auth Validation";
    const password = "mix9-fox";
    const malformedInputs = [
      { name, email, password: "mix-fox" },
      { name: "Invalid\u0000Name", email, password },
      { name, email: "invalid address", password },
    ];
    for (const body of malformedInputs) {
      const response = await request("/api/auth/register", {
        method: "POST",
        body,
      });
      assert.equal(response.status, 400);
      assert.equal(response.payload.statusCode, "VALIDATION_ERROR");
    }

    const weak = await request("/api/auth/register", {
      method: "POST",
      body: { name, email, password: localPart },
    });
    assert.equal(weak.status, 400);
    assert.equal(weak.payload.statusCode, "WEAK_PASSWORD");

    const registered = await request("/api/auth/register", {
      method: "POST",
      body: { name, email: email.toUpperCase(), password },
    });
    assert.equal(registered.status, 201);

    for (const attemptedEmail of [
      email,
      "missing-" + localPart + "@example.invalid",
    ]) {
      const invalid = await request("/api/auth/login", {
        method: "POST",
        body: { email: attemptedEmail, password: "incorrect password" },
      });
      assert.equal(invalid.status, 401);
      assert.equal(invalid.payload.statusCode, "INVALID_CREDENTIALS");
      assert.equal(invalid.value, undefined);
    }

    const login = await request("/api/auth/login", {
      method: "POST",
      body: { email, password },
    });
    assert.equal(login.status, 200);
    assert.ok(login.value.token);
  },
);

test(
  "duplicate email registration returns an account conflict",
  { skip: !api },
  async () => {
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
    assert.equal(
      attempts.find(({ status }) => status === 409).payload.statusCode,
      "EMAIL_ALREADY_EXISTS",
    );
  },
);

test(
  "booking, payment, isolation, cancellation and slot release",
  { skip: !(api && spaceId && date) },
  async () => {
    const first = await register();
    const second = await register();
    const availability = `/api/spaces/${spaceId}/availability?date=${date}`;
    const open = await request(availability);
    assert.equal(open.status, 200);
    const outOfRange = await request(
      `/api/spaces/${spaceId}/availability?date=9999-12-31`,
    );
    assert.equal(outOfRange.status, 400);
    assert.equal(outOfRange.payload.statusCode, "VALIDATION_ERROR");
    const invalidBranch = await request("/api/spaces?branch=invalid");
    assert.equal(invalidBranch.status, 200);
    assert.deepEqual(invalidBranch.value, []);
    const slot = open.value.find(
      ({ status, available }) => status === "available" && available,
    );
    assert.ok(slot, "The isolated fixture must contain a free future slot.");
    const input = { spaceId, date, startHour: slot.hour };
    const unauth = await request("/api/bookings");
    assert.equal(unauth.status, 401);
    assert.equal(unauth.payload.success, false);

    const invalidPage = await request("/api/bookings?page=0&pageSize=101", {
      token: first,
    });
    assert.equal(invalidPage.status, 400);
    assert.equal(invalidPage.payload.statusCode, "VALIDATION_ERROR");

    const invalidSearch = await request(
      "/api/spaces?people=0&maxPrice=-1&time=25",
    );
    assert.equal(invalidSearch.status, 400);
    assert.equal(invalidSearch.payload.statusCode, "VALIDATION_ERROR");

    const invalid = await request("/api/bookings", {
      method: "POST",
      token: first,
      body: { ...input, date: "9999-12-31", startHour: 24, durationHours: 0 },
    });
    assert.equal(invalid.status, 400);
    assert.equal(invalid.payload.statusCode, "VALIDATION_ERROR");

    const past = await request("/api/bookings", {
      method: "POST",
      token: first,
      body: { ...input, date: "2000-01-01" },
    });
    assert.equal(past.status, 400);
    assert.equal(past.payload.statusCode, "INVALID_BOOKING_TIME");

    const attempts = await Promise.all([
      request("/api/bookings", { method: "POST", token: first, body: input }),
      request("/api/bookings", { method: "POST", token: second, body: input }),
    ]);
    assert.deepEqual(attempts.map(({ status }) => status).sort(), [201, 409]);
    const winning = attempts.find(({ status }) => status === 201).value;
    const conflict = attempts.find(({ status }) => status === 409).payload;
    assert.equal(conflict.success, false);
    assert.equal(conflict.statusCode, "SLOT_UNAVAILABLE");

    const [owner, other] =
      attempts[0].status === 201 ? [first, second] : [second, first];
    assert.equal(winning.status, "Confirmed");
    assert.equal(winning.paymentMethod, "Mock");
    assert.equal(winning.paymentStatus, "Success");
    assert.equal(
      winning.totalAmount,
      (await request(`/api/spaces/${spaceId}`)).value.hourlyPrice,
    );
    assert.equal(
      (await request(availability)).value.find(({ hour }) => hour === slot.hour)
        .status,
      "booked",
    );

    const blockedQuote = await request("/api/bookings/quote", {
      method: "POST",
      token: other,
      body: input,
    });
    assert.equal(blockedQuote.status, 409);
    assert.equal(blockedQuote.payload.statusCode, "SLOT_UNAVAILABLE");

    const endpoint = `/api/bookings/${winning.id}`;
    assert.equal((await request(endpoint, { token: owner })).status, 200);
    const privateBooking = await request(endpoint, { token: other });
    assert.equal(privateBooking.status, 404);
    assert.equal(privateBooking.payload.statusCode, "BOOKING_NOT_FOUND");
    assert.equal(
      (await request(`${endpoint}/cancel`, { method: "POST", token: other }))
        .status,
      404,
    );

    const ownerList = await request("/api/bookings?page=1&pageSize=20", {
      token: owner,
    });
    assert.deepEqual(
      ownerList.value.items.map(({ id }) => id),
      [winning.id],
    );
    assert.equal(ownerList.value.pagination.page, 1);
    assert.equal(ownerList.value.pagination.totalItems, 1);
    assert.equal(ownerList.value.pagination.totalPages, 1);
    const lastPage = await request("/api/bookings?page=100000&pageSize=20", {
      token: owner,
    });
    assert.equal(lastPage.value.pagination.page, 1);
    assert.deepEqual(
      lastPage.value.items.map(({ id }) => id),
      [winning.id],
    );

    const calendar = new URL(endpoint + "/calendar", api);
    const fetchCalendar = (token) =>
      fetch(calendar, { headers: { Authorization: "Bearer " + token } });
    assert.equal((await fetch(calendar)).status, 401);
    assert.equal((await fetchCalendar(other)).status, 404);
    const exported = await fetchCalendar(owner);
    assert.equal(exported.status, 200);
    assert.match(exported.headers.get("content-type"), /text\/calendar/);
    assert.match(exported.headers.get("cache-control"), /no-store/);
    const raw = await exported.text();
    assert.ok(raw.split("\r\n").every((line) => Buffer.byteLength(line) <= 75));
    const event = raw.replaceAll("\r\n ", "");
    const utc = (value) =>
      new Date(value).toISOString().replace(/[-:]/g, "").replace(".000Z", "Z");
    assert.ok(event.includes("UID:" + winning.id + "@workora"));
    assert.ok(event.includes("DTSTART:" + utc(winning.startAt)));
    assert.ok(event.includes("DTEND:" + utc(winning.endAt)));
    assert.ok(event.includes("LOCATION:" + winning.branchName));
    const portal = process.env.WORKORA_TEST_PORTAL_URL;
    if (portal) {
      const invalidId = await fetch(new URL("/spaces/invalid", portal), {
        signal: AbortSignal.timeout(30000),
      });
      assert.equal(invalidId.status, 404);

      const search = await fetch(
        new URL("/spaces?branch=invalid&date=9999-12-31&time=24", portal),
        {
          signal: AbortSignal.timeout(30000),
        },
      );
      assert.equal(search.status, 200);

      const historyPage = await fetch(
        new URL("/bookings?page=100000", portal),
        {
          headers: { Cookie: `workora_session=${owner}` },
          redirect: "manual",
          signal: AbortSignal.timeout(30000),
        },
      );
      assert.equal(
        historyPage.status,
        200,
        "Signed-in booking history must render.",
      );
      const html = await historyPage.text();
      assert.ok(
        html.includes(winning.bookingNumber),
        "History must display the booking.",
      );
      assert.doesNotMatch(
        html,
        /Functions cannot be passed directly to Client Components/,
      );
    }

    const otherList = await request("/api/bookings?page=1&pageSize=20", {
      token: other,
    });
    assert.deepEqual(otherList.value.items, []);
    assert.equal(otherList.value.pagination.totalItems, 0);
    const emptyPage = await request("/api/bookings?page=50", { token: other });
    assert.equal(emptyPage.value.pagination.page, 1);
    assert.equal(emptyPage.value.pagination.hasPreviousPage, false);

    const cancelled = await request(`${endpoint}/cancel`, {
      method: "POST",
      token: owner,
    });
    assert.equal(cancelled.status, 200);
    assert.equal(cancelled.value.status, "Cancelled");
    assert.ok(cancelled.value.cancelledAt);
    const repeat = await request(`${endpoint}/cancel`, {
      method: "POST",
      token: owner,
    });
    assert.equal(repeat.value.cancelledAt, cancelled.value.cancelledAt);
    assert.equal(
      (await request(availability)).value.find(({ hour }) => hour === slot.hour)
        .status,
      "available",
    );
    assert.equal(
      (
        await request("/api/bookings", {
          method: "POST",
          token: other,
          body: input,
        })
      ).status,
      201,
    );

    assert.equal((await fetchCalendar(owner)).status, 404);
    if (portal) {
      const logout = await request("/api/auth/logout", {
        method: "POST",
        token: owner,
      });
      assert.equal(logout.status, 200);
      const historyPage = await fetch(new URL("/bookings", portal), {
        headers: { Cookie: `workora_session=${owner}` },
        redirect: "manual",
        signal: AbortSignal.timeout(30000),
      });
      assert.equal(historyPage.status, 307);
      assert.equal(
        historyPage.headers.get("location"),
        "/login?next=%2Fbookings",
      );
    }
  },
);

test(
  "multi-hour search checks the whole window, respects closing time and releases cancellations",
  { skip: !(api && spaceId && date) },
  async () => {
    const token = await register();
    const day = new Date(date + "T00:00:00Z");
    day.setUTCDate(day.getUTCDate() + 1);
    const visit = day.toISOString().slice(0, 10);
    const slots = (
      await request("/api/spaces/" + spaceId + "/availability?date=" + visit)
    ).value;
    const consecutive = slots.findIndex(
      (slot, index) =>
        slots.slice(index, index + 4).length === 4 &&
        slots.slice(index, index + 4).every((s) => s.available),
    );
    assert.ok(
      consecutive >= 0,
      "Use a fixture with at least 4 consecutive free hours",
    );
    const start = slots[consecutive].hour;
    const search = async (time, duration) => {
      const params = new URLSearchParams({
        date: visit,
        durationHours: String(duration),
      });
      if (time !== undefined) params.set("time", String(time));
      const response = await request("/api/spaces?" + params);
      assert.equal(response.status, 200);
      return response.value.find((space) => space.id === spaceId);
    };
    assert.equal((await request("/api/spaces?durationHours=0")).status, 400);
    assert.equal((await request("/api/spaces?durationHours=25")).status, 400);
    assert.equal(await search(slots.at(-1).hour, 2), undefined);
    assert.equal((await search(start, 2)).matchingStartHour, start);
    const body = {
      spaceId,
      date: visit,
      startHour: start + 1,
      durationHours: 1,
    };
    const created = await request("/api/bookings", {
      method: "POST",
      token,
      body,
    });
    assert.equal(created.status, 201);
    try {
      assert.equal(await search(start, 2), undefined);
      assert.equal((await search(start, 1)).matchingStartHour, start);
      assert.equal((await search(start + 2, 2)).matchingStartHour, start + 2);
      assert.equal(
        (await search(undefined, 2)).matchingStartHour,
        slots.find(
          (s, i) =>
            s.available &&
            slots[i + 1]?.available &&
            s.hour !== start &&
            s.hour !== start + 1,
        ).hour,
      );
      const quote = await request("/api/bookings/quote", {
        method: "POST",
        token,
        body: { ...body, startHour: start, durationHours: 2 },
      });
      assert.equal(quote.status, 409);
      assert.equal(quote.payload.statusCode, "SLOT_UNAVAILABLE");
    } finally {
      const cancel = await request(
        "/api/bookings/" + created.value.id + "/cancel",
        { method: "POST", token },
      );
      assert.equal(cancel.status, 200);
    }
    assert.equal((await search(start, 2)).matchingStartHour, start);
  },
);
