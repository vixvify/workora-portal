export class AppError extends Error {
  readonly status: number;
  readonly code?: string;

  constructor(message: string, status: number, code?: string, options?: ErrorOptions) {
    super(message, options);
    this.name = "AppError";
    this.status = status;
    this.code = code;
  }
}

export function isAppError(error: unknown, status: number): error is AppError {
  return error instanceof AppError && error.status === status;
}

export function appErrorMessage(error: unknown, fallback: string) {
  return error instanceof AppError ? error.message : fallback;
}
