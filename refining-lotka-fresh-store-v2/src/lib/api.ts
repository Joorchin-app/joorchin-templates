import { NextResponse } from "next/server";
import { getSessionUser, type SessionUser } from "./auth";
import { joorchinStatus } from "./joorchin";

export function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status });
}

export function fail(message: string, status = 400) {
  return NextResponse.json({ ok: false, error: message }, { status });
}

/** Guards every `/api/admin/*` handler. */
export async function requireAdmin(): Promise<
  { user: SessionUser } | { response: NextResponse }
> {
  const user = await getSessionUser();
  if (!user) {
    return {
      response: NextResponse.json(
        { ok: false, error: "نشست شما منقضی شده است؛ دوباره وارد شوید" },
        { status: 401 },
      ),
    };
  }
  return { user };
}

/** Turns a repository `MutationResult` into a response, preserving the error. */
export function mutationResponse<T>(
  result: { ok: true; data: T } | { ok: false; error: string },
) {
  if (result.ok) return json({ ok: true, data: result.data });
  return fail(result.error, 400);
}

export function backendInfo() {
  const status = joorchinStatus();
  return {
    backend: status.mode,
    connected: status.configured,
    appId: status.appId,
  };
}
