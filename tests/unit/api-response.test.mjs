import assert from "node:assert/strict";
import { test } from "node:test";
import { z } from "zod";
import {
  PaginatedResponseSchema,
  parseApiError,
  parseApiSuccess,
} from "../../src/shared/lib/api-response.ts";

test("parseApiSuccess unwraps enveloped backend success payloads", () => {
  const result = parseApiSuccess(
    {
      success: true,
      status: 201,
      statusCode: "CREATED",
      message: "Booking created",
      data: { id: "b1" },
    },
    z.object({ id: z.string() }),
    201,
  );

  assert.deepEqual(result, {
    success: true,
    status: 201,
    statusCode: "CREATED",
    message: "Booking created",
    data: { id: "b1" },
  });
});

test("parseApiSuccess normalizes direct JSON payloads into ApiSuccessResponse", () => {
  const result = parseApiSuccess(
    [{ id: "s1" }],
    z.array(z.object({ id: z.string() })),
    200,
  );

  assert.deepEqual(result, {
    success: true,
    status: 200,
    statusCode: "SUCCESS",
    data: [{ id: "s1" }],
  });
});

test("parseApiSuccess accepts nullable message and statusCode from ASP.NET serialization", () => {
  const result = parseApiSuccess(
    {
      success: true,
      status: 200,
      statusCode: "SUCCESS",
      message: null,
      data: [{ id: "b1" }],
    },
    z.array(z.object({ id: z.string() })),
    200,
  );

  assert.deepEqual(result, {
    success: true,
    status: 200,
    statusCode: "SUCCESS",
    data: [{ id: "b1" }],
  });
});

test("parseApiError normalizes backend error envelope and ProblemDetails", () => {
  const standard = parseApiError(
    {
      success: false,
      status: 409,
      statusCode: "SLOT_UNAVAILABLE",
      error: "Conflict",
      message: "The selected slot is no longer available.",
      errors: [{ field: "startHour", message: "Already booked" }],
    },
    409,
  );

  assert.deepEqual(standard, {
    success: false,
    status: 409,
    statusCode: "SLOT_UNAVAILABLE",
    error: "Conflict",
    message: "The selected slot is no longer available.",
    errors: [{ field: "startHour", message: "Already booked" }],
  });

  const problem = parseApiError(
    {
      status: 400,
      title: "Bad Request",
      detail: "Invalid date",
    },
    400,
  );

  assert.deepEqual(problem, {
    success: false,
    status: 400,
    statusCode: "ERROR",
    error: "Bad Request",
    message: "Invalid date",
  });
});

test("PaginatedResponseSchema validates server-computed pagination metadata", () => {
  const schema = PaginatedResponseSchema(z.object({ id: z.string() }));
  const parsed = schema.parse({
    items: [{ id: "1" }, { id: "2" }],
    pagination: {
      page: 2,
      pageSize: 20,
      totalItems: 22,
      totalPages: 2,
      hasNextPage: false,
      hasPreviousPage: true,
    },
  });

  assert.equal(parsed.items.length, 2);
  assert.equal(parsed.pagination.page, 2);
  assert.equal(parsed.pagination.totalPages, 2);
  assert.equal(parsed.pagination.hasPreviousPage, true);
  assert.equal(parsed.pagination.hasNextPage, false);
});
