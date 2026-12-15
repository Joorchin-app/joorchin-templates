import { NextResponse } from "next/server";
import { destroySession, SESSION_COOKIE, sessionCookieOptions } from "@/lib/auth";
import { getJoorchin } from "@/lib/joorchin";

export async function POST() {
  const client = await getJoorchin();
  if (client) {
    try {
      await client.auth.logout();
    } catch {
      /* the local session is still cleared below */
    }
  }
  await destroySession();
  const res = NextResponse.json({ ok: true });
  res.cookies.set(SESSION_COOKIE, "", { ...sessionCookieOptions, maxAge: 0 });
  return res;
}
