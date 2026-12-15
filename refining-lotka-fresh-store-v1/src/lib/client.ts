"use client";

/** Thin client for the site's own API surface. */
export class ApiError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export async function api<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(path, {
    ...init,
    headers: { "content-type": "application/json", ...(init?.headers ?? {}) },
    cache: "no-store",
  });
  const text = await res.text();
  const payload = (text ? JSON.parse(text) : {}) as T & { error?: string };
  if (!res.ok) {
    throw new ApiError(payload.error || `Request failed (${res.status})`, res.status);
  }
  return payload;
}
