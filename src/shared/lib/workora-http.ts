import "server-only";
import type { ZodType } from "zod";

export class WorkoraHttpError extends Error {
  constructor(readonly status: number) {
    super(`Workora API returned HTTP ${status}`);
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
    const response = await this.request(
      path,
      { headers: token ? { Authorization: `Bearer ${token}` } : undefined },
      query,
    );
    return schema.parse(await response.json());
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

  async send<T>(path: string, body: unknown, schema: ZodType<T>, token?: string): Promise<T> {
    const response = await this.write(path, body, token);
    return schema.parse(await response.json());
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

    if (!response.ok) throw new WorkoraHttpError(response.status);
    return response;
  }
}
