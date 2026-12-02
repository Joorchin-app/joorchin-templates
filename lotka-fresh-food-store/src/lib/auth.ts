import { createHmac, timingSafeEqual } from "node:crypto";

const SECRET = process.env.AUTH_SECRET || "lotka-dev-secret-change-me";
const WEEK = 7 * 24 * 60 * 60 * 1000;

export type Session = {
  sub: string;
  phone: string;
  name?: string | null;
  exp: number;
};

function hmac(input: string): string {
  return createHmac("sha256", SECRET).update(input).digest("base64url");
}

export function signSession(payload: Omit<Session, "exp">): string {
  const body = Buffer.from(
    JSON.stringify({ ...payload, exp: Date.now() + WEEK }),
  ).toString("base64url");
  return `${body}.${hmac(body)}`;
}

export function verifySession(token: string | null | undefined): Session | null {
  if (!token) return null;
  const [body, sig] = token.split(".");
  if (!body || !sig) return null;
  const expected = hmac(body);
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !timingSafeEqual(a, b)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, "base64url").toString("utf8")) as Session;
    if (typeof parsed.exp !== "number" || parsed.exp < Date.now()) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function sessionFromRequest(req: Request): Session | null {
  const header = req.headers.get("authorization");
  const bearer = header?.startsWith("Bearer ") ? header.slice(7) : null;
  const cookie = req.headers.get("cookie") ?? "";
  const fromCookie = /(?:^|;\s*)lotka_session=([^;]+)/.exec(cookie)?.[1];
  return verifySession(bearer ?? (fromCookie ? decodeURIComponent(fromCookie) : null));
}
