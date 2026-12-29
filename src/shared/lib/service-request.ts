import "server-only";

type ErrorHandler = (error: unknown, fallback: string) => never;
type ExpectedFailure = (error: unknown) => boolean;

export function createServiceRequest(handleError: ErrorHandler) {
  function request<T>(
    fallback: string,
    operation: () => Promise<T>,
  ): Promise<T>;
  function request<T>(
    fallback: string,
    operation: () => Promise<T>,
    isAbsent: ExpectedFailure,
  ): Promise<T | undefined>;
  async function request<T>(
    fallback: string,
    operation: () => Promise<T>,
    isAbsent?: ExpectedFailure,
  ) {
    try {
      return await operation();
    } catch (error) {
      if (isAbsent?.(error)) return undefined;
      return handleError(error, fallback);
    }
  }
  return request;
}
