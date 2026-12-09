import type { ZodType } from "zod";

const BASE_URL = "/api";

type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

export class ApiError extends Error {
  status: number;

  constructor(status: number, message: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function request<T>(
  method: HttpMethod,
  path: string,
  schema?: ZodType<T>,
  body?: unknown,
  signal?: AbortSignal,
): Promise<T> {
  const response = await fetch(`${BASE_URL}${path}`, {
    method,
    headers: body === undefined ? undefined : { "content-type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
    signal,
  });

  if (!response.ok) {
    throw new ApiError(
      response.status,
      `Запрос «${method} ${path}» завершился ошибкой ${response.status}`,
    );
  }

  if (schema === undefined || response.status === 204) {
    return undefined as T;
  }

  const parsed = schema.safeParse(await response.json());

  if (!parsed.success) {
    throw new ApiError(response.status, "Получены некорректные данные");
  }

  return parsed.data;
}

export const api = {
  get: <T>(path: string, schema: ZodType<T>, signal?: AbortSignal) =>
    request("GET", path, schema, undefined, signal),
  post: <T>(path: string, body: unknown, schema: ZodType<T>) =>
    request("POST", path, schema, body),
  put: <T>(path: string, body: unknown, schema: ZodType<T>) =>
    request("PUT", path, schema, body),
  delete: <T = void>(path: string, schema?: ZodType<T>) => request<T>("DELETE", path, schema),
};
