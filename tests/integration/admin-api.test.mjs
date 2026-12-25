import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import test from "node:test";

const {
  WORKORA_TEST_API_URL: api,
  WORKORA_TEST_ADMIN_EMAIL: adminEmail,
  WORKORA_TEST_ADMIN_PASSWORD: adminPassword,
  WORKORA_TEST_DATE: date,
  WORKORA_TEST_R2_INSPECT_URL: objectIndex,
} = process.env;

async function request(path, { method = "GET", token, json, form } = {}) {
  const headers = token ? { Authorization: "Bearer " + token } : {};
  if (json) headers["Content-Type"] = "application/json";
  const response = await fetch(api + path, {
    method, headers, body: form ?? (json && JSON.stringify(json)), signal: AbortSignal.timeout(25000),
  });
  const body = await response.json();
  return { status: response.status, data: body.data, code: body.statusCode };
}

async function signIn(email, password) {
  const response = await request("/api/auth/login", { method: "POST", json: { email, password } });
  assert.equal(response.status, 200);
  return response.data.token;
}

const png = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAJ+yM8sAAAAASUVORK5CYII=", "base64");
function recordForm(record, image) {
  const form = new FormData();
  form.set("data", JSON.stringify(record));
  if (image) form.set("image", new File([image], "cover.png", { type: "image/png" }));
  return form;
}

async function objects() {
  const response = await fetch(objectIndex);
  assert.ok(response.ok);
  return response.json();
}

test("admin manages branches and spaces, protects bookings, and uploads cover images", {
  skip: !(api && adminEmail && adminPassword && date),
}, async () => {
  assert.equal((await request("/api/admin/branches")).status, 401);

  const admin = await signIn(adminEmail, adminPassword);
  assert.equal((await request("/api/auth/session", { token: admin })).data.role, "Admin");

  const customerEmail = "admin-test-" + randomUUID() + "@example.invalid";
  const password = "a temporary coworking passphrase";
  assert.equal((await request("/api/auth/register", {
    method: "POST", json: { name: "Test Customer", email: customerEmail, password },
  })).status, 201);
  const customer = await signIn(customerEmail, password);
  for (const resource of ["branches", "spaces", "bookings"]) {
    assert.equal((await request("/api/admin/" + resource, { token: customer })).status, 403);
  }

  const branchInput = {
    name: "Test Branch " + randomUUID().slice(0, 8), address: "Bangkok", district: null, transit: null,
    description: null, latitude: 13.75, longitude: 100.5, openTime: "09:00:00", closeTime: "18:00:00",
    isActive: true, imageAlt: null,
  };

  const forbidden = await request("/api/admin/branches", {
    method: "POST", token: customer, form: recordForm(branchInput),
  });
  assert.equal(forbidden.status, 403);
  const invalid = await request("/api/admin/branches", {
    method: "POST", token: admin, form: recordForm({ ...branchInput, closeTime: "08:00:00" }),
  });
  assert.equal(invalid.status, 400);

  const badImage = await request("/api/admin/branches", {
    method: "POST", token: admin, form: recordForm(branchInput, Buffer.from("Not a verified PNG image")),
  });
  assert.equal(badImage.status, 400);
  assert.equal(badImage.code, "VALIDATION_ERROR");

  const branch = await request("/api/admin/branches", {
    method: "POST", token: admin, form: recordForm(branchInput, objectIndex ? png : undefined),
  });
  assert.equal(branch.status, 201, JSON.stringify(branch));
  assert.equal((await request("/api/branches/" + branch.data.id)).status, 200);
  if (objectIndex) {
    assert.match(branch.data.imageUrl, /\/workora\/images\/[a-f0-9]{32}\.png$/);
    assert.ok((await objects()).some((key) => branch.data.imageUrl.endsWith(key)));
  }

  const spaceInput = {
    branchId: branch.data.id, name: "Studio", description: null, type: "MeetingRoom", floor: 1,
    capacity: 6, hourlyRate: 250.5, amenities: ["Wi-Fi"], status: "Active", imageAlt: null,
  };
  const space = await request("/api/admin/spaces", { method: "POST", token: admin, form: recordForm(spaceInput) });
  assert.equal(space.status, 201, JSON.stringify(space));
  const objectCount = objectIndex ? (await objects()).length : 0;
  const duplicate = await request("/api/admin/spaces", {
    method: "POST", token: admin, form: recordForm(spaceInput, objectIndex ? png : undefined),
  });
  assert.equal(duplicate.status, 409);
  assert.equal(duplicate.code, "SPACE_NAME_EXISTS");
  if (objectIndex) assert.equal((await objects()).length, objectCount);

  const booking = await request("/api/bookings", {
    method: "POST", token: customer, json: { spaceId: space.data.id, date, startHour: 10 },
  });
  assert.equal(booking.status, 201, JSON.stringify(booking));
  const bookings = await request("/api/admin/bookings?" + new URLSearchParams({ branch: branch.data.id, date }), { token: admin });
  assert.equal(bookings.status, 200);
  assert.equal(bookings.data.items[0].id, booking.data.id);
  assert.equal(bookings.data.items[0].customerEmail, customerEmail);

  const edited = await request("/api/admin/spaces/" + space.data.id, {
    method: "PUT", token: admin,
    form: recordForm({ ...spaceInput, updatedAt: space.data.updatedAt, status: "Maintenance" }),
  });
  assert.equal(edited.status, 200, JSON.stringify(edited));
  assert.equal((await request("/api/spaces/" + space.data.id)).status, 404);
  assert.equal((await request("/api/bookings/" + booking.data.id, { token: customer })).status, 200);
  const stale = await request("/api/admin/spaces/" + space.data.id, {
    method: "PUT", token: admin, form: recordForm({ ...spaceInput, updatedAt: space.data.updatedAt }),
  });
  assert.equal(stale.status, 409);
  assert.equal(stale.code, "STALE_UPDATE");

  const closed = await request("/api/admin/branches/" + branch.data.id, {
    method: "PUT", token: admin, form: recordForm({
      ...branchInput, updatedAt: branch.data.updatedAt, isActive: false, removeImage: true,
    }),
  });
  assert.equal(closed.status, 200, JSON.stringify(closed));
  assert.equal(closed.data.imageUrl, null);
  assert.equal((await request("/api/branches/" + branch.data.id)).status, 404);
  if (objectIndex) assert.ok(!(await objects()).some((key) => branch.data.imageUrl.endsWith(key)));
});
