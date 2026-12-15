import { NextResponse } from "next/server";
import { getSession } from "@/lib/auth";
import type { AdminSession } from "@/lib/types";

export const json = (data: unknown, init?: ResponseInit) => NextResponse.json(data, init);

export class HttpError extends Error {
  constructor(
    message: string,
    readonly status: number,
  ) {
    super(message);
  }
}

export function errorResponse(err: unknown, fallback = "خطایی رخ داد.") {
  if (err instanceof HttpError) {
    return NextResponse.json({ error: err.message }, { status: err.status });
  }
  const message = err instanceof Error ? err.message : fallback;
  const status = /not found/i.test(message) ? 404 : 500;
  return NextResponse.json({ error: message }, { status });
}

/**
 * Guard for every `/api/admin/*` handler. A missing or expired session is a
 * 401; the dashboard layout performs the same check before rendering.
 */
export async function requireAdmin(): Promise<AdminSession> {
  const session = await getSession();
  if (!session) throw new HttpError("نیاز به ورود مدیر است.", 401);
  return session;
}

export async function readJson<T>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    throw new HttpError("بدنهٔ درخواست نامعتبر است.", 400);
  }
}

export function requireField(value: unknown, name: string): string {
  if (typeof value !== "string" || !value.trim()) {
    throw new HttpError(`فیلد «${name}» الزامی است.`, 400);
  }
  return value.trim();
}
