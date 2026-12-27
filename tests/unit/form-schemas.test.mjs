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
      return nextResolve(pathToFileURL(target).href + ".ts", context);
    }
    if (specifier === "./validation")
      return nextResolve("./validation.ts", context);
    return nextResolve(specifier, context);
  },
});

const { SpaceFilterSchema } =
  await import("../../src/features/spaces/space.schema.ts");
const { QuoteRequestSchema } =
  await import("../../src/features/bookings/booking.schema.ts");
const { AdminCatalogSchema } =
  await import("../../src/features/admin/admin.schema.ts");
const { ContentFormSchema, buildPublication } =
  await import("../../src/features/admin/content.schema.ts");
const { EnrollmentSchema } =
  await import("../../src/features/membership/membership.schema.ts");

const id = "7c020000-0000-4000-8000-000000000011";
const date = "2027-01-02";

test("space filters accept blank values and preserve zero, rejecting past dates and invalid capacity", () => {
  const schema = SpaceFilterSchema(date);
  const filters = {
    branch: "",
    type: "",
    date: "",
    people: "",
    time: "0",
    maxPrice: "0",
  };
  assert.deepEqual(schema.parse(filters), { ...filters, time: 0, maxPrice: 0 });
  assert.equal(
    schema.safeParse({ ...filters, date: "2027-01-01" }).success,
    false,
  );
  assert.equal(schema.safeParse({ ...filters, people: "0" }).success, false);
});

test("booking requires duration even if the start time is midnight", () => {
  const fields = { spaceId: id, date, startHour: "0", durationHours: "1" };
  assert.deepEqual(QuoteRequestSchema.parse(fields), {
    ...fields,
    startHour: 0,
    durationHours: 1,
  });
  assert.equal(
    QuoteRequestSchema.safeParse({ ...fields, durationHours: "" }).success,
    false,
  );
});

test("branch hours and upload errors target the right fields", () => {
  const branch = {
    kind: "branches",
    name: "Workora",
    address: "Bangkok",
    district: "",
    transit: "",
    description: "",
    latitude: "",
    longitude: "",
    openTime: "09:00",
    closeTime: "18:00",
    imageAlt: "",
    updatedAt: "",
    removeImage: false,
    isActive: "false",
  };
  assert.equal(AdminCatalogSchema.parse(branch).openTime, "09:00:00");
  for (const [field, value] of [
    ["closeTime", "09:00"],
    ["image", new File(["test"], "invalid.txt", { type: "text/plain" })],
  ]) {
    const result = AdminCatalogSchema.safeParse({ ...branch, [field]: value });
    assert.equal(result.success, false);
    assert.deepEqual(result.error.issues[0].path, [field]);
  }
});

test("editing plans preserves identity and distinguishes free from missing prices", () => {
  const fields = {
    name: "Flex",
    description: "",
    monthlyPrice: "0",
    deskDays: "",
    meetingHours: "0",
    allBranches: "one",
  };
  const parse = (values) =>
    ContentFormSchema.safeParse({
      section: "plans",
      fields: { ...fields, ...values },
    });
  assert.equal(parse({ monthlyPrice: "" }).success, false);
  assert.equal(parse({ meetingHours: "" }).success, false);
  const initial = {
    revision: id,
    plans: [],
    promotions: [],
    faq: [],
    contact: null,
  };
  const content = buildPublication(initial, parse({}).data, id);
  const edited = buildPublication(content, parse({ name: "Updated" }).data, id);
  assert.equal(edited.plans.length, 1);
  const [plan] = edited.plans;
  assert.equal(plan.id, id);
  assert.equal(plan.name, "Updated");
  assert.equal(plan.monthlyPrice, 0);
  assert.equal(plan.deskDays, null);
  assert.equal(
    EnrollmentSchema.safeParse({ plan, branchId: null }).success,
    false,
  );
  assert.equal(
    EnrollmentSchema.safeParse({ plan, branchId: id }).success,
    true,
  );
  assert.equal(
    EnrollmentSchema.safeParse({
      plan: { ...plan, allBranches: true },
      branchId: null,
    }).success,
    true,
  );
});
