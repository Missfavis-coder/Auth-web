import { getBaseUrl, getAuthToken } from "./config";

export class ApiError<T = unknown> extends Error {
  status: number;
  data?: T;

  constructor(message: string, status: number, data?: T) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

const defaultOptions: RequestInit = {
  cache: "no-store",
};

async function parseJsonSafe(response: Response) {
  const contentType = response.headers.get("content-type") || "";
  if (!contentType.includes("application/json")) return undefined;
  try {
    return await response.json();
  } catch {
    return undefined;
  }
}

async function request<T>(endpoint: string, init: RequestInit = {}): Promise<T> {
  const url = `${getBaseUrl()}${endpoint}`;

  const token = getAuthToken();
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  const headers: HeadersInit = {
    ...(isFormData ? {} : { "Content-Type": "application/json" }),
    ...(init.headers || {}),
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const response = await fetch(url, {
    ...defaultOptions,
    ...init,
    headers,
  });

  if (response.status === 204) {
    return undefined as unknown as T;
  }

  const data = (await parseJsonSafe(response)) as T | { message?: string } | undefined;

  if (!response.ok) {
    const message = (data as { message?: string } | undefined)?.message || `Request failed with status ${response.status}`;
    throw new ApiError(message, response.status, data as T | undefined);
  }

  return data as T;
}

export const apiClient = {
  get: <T>(endpoint: string, options: RequestInit = {}) =>
    request<T>(endpoint, { ...options, method: "GET" }),
  post: <T>(endpoint: string, body?: any, options: RequestInit = {}) =>
    request<T>(endpoint, {
      ...options,
      method: "POST",
      body: body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
    }),
  put: <T>(endpoint: string, body?: any, options: RequestInit = {}) =>
    request<T>(endpoint, {
      ...options,
      method: "PUT",
      body: body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
    }),
  patch: <T>(endpoint: string, body?: any, options: RequestInit = {}) =>
    request<T>(endpoint, {
      ...options,
      method: "PATCH",
      body: body instanceof FormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
    }),
  delete: <T>(endpoint: string, options: RequestInit = {}) =>
    request<T>(endpoint, { ...options, method: "DELETE" }),
};

