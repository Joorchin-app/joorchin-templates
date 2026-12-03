/**
 * لایهٔ اتصال به `@joorchin/client-sdk`
 *
 * در صورت تنظیم VITE_APP_ID و VITE_JOORCHIN_SERVER_URL، درخواست‌های
 * هویتی و پرداخت از سرور Joorchin انجام می‌شود. در غیر این صورت
 * فروشگاه به‌صورت محلی (OTP آزمایشی + درگاه شبیه‌سازی‌شده) کار می‌کند.
 *
 * در نسخهٔ Vite این ماژول کاملاً سمت مرورگر است؛ SDK هرگز در مرورگر
 * بارگذاری نمی‌شود و توابع سمت سرور رفع شده‌اند.
 */

function normalizeBase(value: string | undefined): string {
  const raw = (value ?? "").trim();
  if (!raw || raw === "/") return "";
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withSlash.endsWith("/") ? withSlash.slice(0, -1) : withSlash;
}

/** پایهٔ مسیر برنامه (خالی = ریشه) */
export const BASE = normalizeBase(import.meta.env.VITE_BASE);

/** نشانی نسبی → نشانی کامل با احترام به پایهٔ مسیر */
export function asset(path: string): string {
  const raw = String(path ?? "").trim();
  if (!raw) return BASE || "/";
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//")) return raw;
  const clean = raw.replace(/^\/+/, "");
  return `${BASE}/${clean}`;
}

export const APP_ID =
  import.meta.env.VITE_APP_ID ||
  import.meta.env.VITE_JOORCHIN_APP_ID ||
  null;

export const SERVER_URL =
  import.meta.env.VITE_JOORCHIN_SERVER_URL ||
  import.meta.env.JOORCHIN_SERVER_URL ||
  null;

/** پیام راه‌اندازی وقتی پیکربندی وجود ندارد */
export const SETUP_MESSAGE =
  "پیکربندی Joorchin انجام نشده است (VITE_APP_ID / VITE_JOORCHIN_SERVER_URL). " +
  "در این حالت نوشتن‌ها فقط در پایگاه‌دادهٔ محلی انجام می‌شود، پیامک و درگاه پرداخت " +
  "به‌صورت نمایشی عمل می‌کنند و هیچ پاسخ موفقی ساخته نمی‌شود.";

export type JoOrchinStatus = {
  configured: boolean;
  serverUrl: string | null;
  appId: string | null;
  mode: "live" | "local";
  base: string;
  setup: string | null;
};

export function joorchinStatus(): JoOrchinStatus {
  const configured = Boolean(APP_ID && SERVER_URL);
  return {
    configured,
    serverUrl: SERVER_URL,
    appId: APP_ID,
    mode: configured ? "live" : "local",
    base: BASE,
    setup: configured ? null : SETUP_MESSAGE,
  };
}
