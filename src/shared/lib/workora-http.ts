import "server-only";
import type { ZodType } from "zod";
import { HttpBaseUrlSchema } from "@/shared/config/runtime.schema";
import { WorkoraHttpError } from "@/shared/errors/workora.error";
import { parseApiError, parseApiSuccess } from "@/shared/lib/api-response";
import type {
  ApiErrorResponse,
  ApiSuccessResponse,
} from "@/shared/types/response";

async function readApiError(
  response: Response,
): Promise<ApiErrorResponse | undefined> {
  if (!response.headers.get("content-type")?.includes("json")) return;
  try {
    return parseApiError(await response.json(), response.status);
  } catch {
    return undefined;
  }
}

export class WorkoraHttp {
  private readonly baseUrl?: URL;

  constructor(baseUrl?: string) {
    if (!baseUrl) return;
    const result = HttpBaseUrlSchema.safeParse(baseUrl);
    if (!result.success) {
      throw new Error(
        "WORKORA_API_URL must be an HTTP(S) base URL without credentials, query, or fragment",
      );
    }
    const url = result.data;
    if (!url.pathname.endsWith("/")) url.pathname += "/";
    this.baseUrl = url;
  }

  async readText(path: string, token: string, mediaType: string) {
    const response = await this.request(path, {
      headers: { Authorization: "Bearer " + token, Accept: mediaType },
    });
    if (response.headers.get("content-type")?.split(";")[0] !== mediaType)
      throw new WorkoraHttpError(502);
    return response.text();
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

  async sendForm<T>(
    path: string,
    method: "POST" | "PUT",
    body: FormData,
    schema: ZodType<T>,
    token: string,
  ): Promise<T> {
    const response = await this.request(
      path,
      { method, body, headers: { Authorization: `Bearer ${token}` } },
      undefined,
      25000,
    );
    return parseApiSuccess(await response.json(), schema, response.status).data;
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
    timeout = 8000,
  ) {
    if (!this.baseUrl)
      throw new Error("WORKORA_API_URL is required to load Workora data");
    const url = new URL(path, this.baseUrl);
    if (query) url.search = query.toString();

    const response = await fetch(url, {
      ...options,
      cache: "no-store",
      redirect: "error",
      signal: AbortSignal.timeout(timeout),
    });

    if (!response.ok) {
      throw new WorkoraHttpError(response.status, await readApiError(response));
    }

    return response;
  }
}
