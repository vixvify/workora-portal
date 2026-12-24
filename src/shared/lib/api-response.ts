import { z, type ZodType } from "zod";
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
  PaginatedResponse,
} from "@/shared/types/response";

const ApiErrorFieldSchema = z.object({
  field: z.string().nullish(),
  code: z.string().nullish(),
  message: z.string(),
});

const RawErrorEnvelopeSchema = z.object({
  success: z.literal(false).optional(),
  status: z.number().int().optional(),
  statusCode: z.string().nullish(),
  error: z.string().nullish(),
  message: z.string().nullish(),
  title: z.string().nullish(),
  detail: z.string().nullish(),
  errors: z
    .union([
      z.array(ApiErrorFieldSchema),
      z.record(z.string(), z.array(z.string())),
    ])
    .nullish(),
});

export const PaginationMetaSchema = z.object({
  page: z.number().int().min(1),
  pageSize: z.number().int().min(1),
  totalItems: z.number().int().nonnegative(),
  totalPages: z.number().int().nonnegative(),
  hasNextPage: z.boolean(),
  hasPreviousPage: z.boolean(),
});

export function PaginatedResponseSchema<T extends ZodType>(
  itemSchema: T,
): ZodType<PaginatedResponse<z.output<T>>> {
  return z.object({
    items: z.array(itemSchema),
    pagination: PaginationMetaSchema,
  });
}

export function ApiSuccessResponseSchema<T extends ZodType>(dataSchema: T) {
  return z.object({
    success: z.literal(true).optional(),
    status: z.number().int().optional(),
    statusCode: z.string().nullish(),
    message: z.string().nullish(),
    data: dataSchema,
  });
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function parseApiSuccess<T>(
  payload: unknown,
  dataSchema: ZodType<T>,
  httpStatus = 200,
): ApiSuccessResponse<T> {
  if (isRecord(payload) && Object.hasOwn(payload, "data")) {
    const parsed = ApiSuccessResponseSchema(dataSchema).parse(payload);
    return {
      success: true,
      data: parsed.data,
      status: parsed.status ?? httpStatus,
      statusCode:
        parsed.statusCode ?? (httpStatus === 201 ? "CREATED" : "SUCCESS"),
      ...(parsed.message ? { message: parsed.message } : {}),
    };
  }

  return {
    success: true,
    data: dataSchema.parse(payload),
    status: httpStatus,
    statusCode: httpStatus === 201 ? "CREATED" : "SUCCESS",
  };
}

export function parseApiError(
  payload: unknown,
  httpStatus: number,
): ApiErrorResponse {
  const parsed = RawErrorEnvelopeSchema.safeParse(payload);
  if (!parsed.success) {
    return {
      success: false,
      status: httpStatus,
      statusCode: "ERROR",
      error: `Workora API returned HTTP ${httpStatus}`,
    };
  }

  const raw = parsed.data;
  const errorText =
    raw.error ??
    raw.title ??
    raw.message ??
    `Workora API returned HTTP ${httpStatus}`;
  const messageText = raw.message ?? raw.detail;

  return {
    success: false,
    status: raw.status ?? httpStatus,
    statusCode: raw.statusCode ?? "ERROR",
    error: errorText,
    ...(messageText ? { message: messageText } : {}),
    ...(raw.errors
      ? {
          errors: Array.isArray(raw.errors)
            ? raw.errors.map((item) => ({
                ...(item.field ? { field: item.field } : {}),
                ...(item.code ? { code: item.code } : {}),
                message: item.message,
              }))
            : raw.errors,
        }
      : {}),
  };
}
