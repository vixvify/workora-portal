import "server-only";
import type { ZodType } from "zod";
import { parseApiError, parseApiSuccess } from "@/shared/lib/api-response";
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
} from "@/shared/types/response";

export class WorkoraHttpError extends Error {
  readonly statusCode?: string;
  readonly apiError?: ApiErrorResponse;

  constructor(
    readonly status: number,
    apiError?: ApiErrorResponse,
  ) {
    super(
      apiError?.message ??
        apiError?.error ??
        `Workora API returned HTTP ${status}`,
    );
    this.name = "WorkoraHttpError";
    this.statusCode = apiError?.statusCode;
    this.apiError = apiError;
  }
}

export class WorkoraHttp {
  private readonly baseUrl?: URL;

  constructor(baseUrl?: string) {
    if (!baseUrl) return;
    this.baseUrl = new URL(baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`);
    if (
      !["http:", "https:"].includes(this.baseUrl.protocol) ||
      this.baseUrl.username ||
      this.baseUrl.password ||
      this.baseUrl.search ||
      this.baseUrl.hash
    ) {
      throw new Error(
        "WORKORA_API_URL must be an HTTP(S) base URL without credentials, query, or fragment",
      );
    }
  }

  async read<T>(
    path: string,
    schema: ZodType<T>,
    query?: URLSearchParams,
    token?: string,
  ): Promise<T> {
    return (await this.readEnvelope(path, schema, query, token)).data;
  }

  async readEnvelope<T>(
    path: string,
    schema: ZodType<T>,
    query?: URLSearchParams,
    token?: string,
  ): Promise<ApiSuccessResponse<T>> {
    const response = await this.request(
      path,
      { headers: token ? { Authorization: `Bearer ${token}` } : undefined },
      query,
    );
    return parseApiSuccess(await response.json(), schema, response.status);
  }

  async find<T>(path: string, schema: ZodType<T>): Promise<T | undefined> {
    try {
      return await this.read(path, schema);
    } catch (error) {
      if (error instanceof WorkoraHttpError && error.status === 404)
        return undefined;
      throw error;
    }
  }

  async send<T>(
    path: string,
    body: unknown,
    schema: ZodType<T>,
    token?: string,
  ): Promise<T> {
    return (await this.sendEnvelope(path, body, schema, token)).data;
  }

  async sendEnvelope<T>(
    path: string,
    body: unknown,
    schema: ZodType<T>,
    token?: string,
  ): Promise<ApiSuccessResponse<T>> {
    const response = await this.write(path, body, token);
    return parseApiSuccess(await response.json(), schema, response.status);
  }

  async submit(path: string, body?: unknown, token?: string): Promise<void> {
    await this.write(path, body, token);
  }

  private write(path: string, body?: unknown, token?: string) {
    const headers = new Headers();
    if (body !== undefined) headers.set("Content-Type", "application/json");
    if (token) headers.set("Authorization", `Bearer ${token}`);
    return this.request(path, {
      method: "POST",
      headers,
      body: JSON.stringify(body),
    });
  }

  private async request(
    path: string,
    options: RequestInit,
    query?: URLSearchParams,
  ) {
    if (!this.baseUrl)
      throw new Error("WORKORA_API_URL is required to load Workora data");
    const url = new URL(path, this.baseUrl);
    if (query) url.search = query.toString();

    const response = await fetch(url, {
      ...options,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(8_000),
    });

    if (!response.ok) {
      let apiError: ApiErrorResponse | undefined;
      if (response.headers.get("content-type")?.includes("json")) {
        try {
          apiError = parseApiError(await response.json(), response.status);
        } catch {
          apiError = undefined;
        }
      }
      throw new WorkoraHttpError(response.status, apiError);
    }

    return response;
  }
}
