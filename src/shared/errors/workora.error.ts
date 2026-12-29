import "server-only";
import type { ApiErrorResponse } from "@/shared/types/response";
import { AppError } from "./app.error";

export class WorkoraHttpError extends Error {
  readonly status: number;
  readonly statusCode?: string;
  readonly apiError?: ApiErrorResponse;

  constructor(status: number, apiError?: ApiErrorResponse) {
    super(
      apiError?.message ??
        apiError?.error ??
        `Workora API returned HTTP ${status}`,
    );
    this.name = "WorkoraHttpError";
    this.status = status;
    this.statusCode = apiError?.statusCode;
    this.apiError = apiError;
  }
}

export function isWorkoraHttpError(
  error: unknown,
  status: number,
): error is WorkoraHttpError {
  return error instanceof WorkoraHttpError && error.status === status;
}

export function createFeatureErrorHandler(
  messages: Readonly<Record<string, string>>,
) {
  return (error: unknown, fallback: string): never => {
    if (error instanceof WorkoraHttpError) {
      const code = error.statusCode;
      const key =
        code && Object.hasOwn(messages, code) ? code : String(error.status);
      const message = Object.hasOwn(messages, key) ? messages[key] : fallback;
      throw new AppError(message, error.status, code, { cause: error });
    }
    throw error;
  };
}
