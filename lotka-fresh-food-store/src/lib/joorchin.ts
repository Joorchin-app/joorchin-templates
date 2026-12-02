/**
 * لایهٔ اتصال به `@joorchin/client-sdk`
 *
 * اگر متغیرهای محیطی JOORCHIN_APP_ID و JOORCHIN_SERVER_URL تنظیم شده باشند،
 * تمام درخواست‌های هویتی و پرداخت از مسیر سرور به API جورچین می‌روند.
 * در غیر این صورت فروشگاه به‌صورت محلی (OTP آزمایشی + درگاه شبیه‌سازی‌شده)
 * کار می‌کند تا هیچ‌وقت سبد خرید از دست نرود.
 *
 * نکتهٔ امنیتی: توکن و رمز سرویس هرگز به مرورگر نمی‌رود؛ فقط از routeهای
 * سمت سرور (app/api/*) استفاده می‌شود.
 */

type AnyClient = Record<string, any>;

/* ── درز پیکربندی (Config seam) ───────────────────────────
 * طبق J-T / START_HERE: همهٔ پیکربندی Joorchin فقط از همین فایل.
 * نام‌ها: VITE_APP_ID (تزریق‌شده توسط Joorchin) با پشتیبانی از
 * VITE_JOORCHIN_APP_ID / JOORCHIN_APP_ID به‌عنوان alias قدیمی.
 * پایهٔ مسیر: VITE_BASE  (محلی "/" و پیش‌نمایش "/app/<id>/")
 * در Next معادل NEXT_PUBLIC_BASE_PATH است و از طریق next.config
 * به‌صورت یکسان به سرور و مرورگر تزریق می‌شود تا هیدریشن نشکند.
 * VITE_* عمومی‌اند؛ هیچ رمزی نباید اینجا باشد.
 * ─────────────────────────────────────────────────────── */

function normalizeBase(value: string | undefined): string {
  const raw = (value ?? "").trim();
  if (!raw || raw === "/") return "";
  const withSlash = raw.startsWith("/") ? raw : `/${raw}`;
  return withSlash.endsWith("/") ? withSlash.slice(0, -1) : withSlash;
}

/** پایهٔ مسیر برنامه (خالی = ریشه) */
export const BASE = normalizeBase(
  process.env.NEXT_PUBLIC_BASE_PATH || process.env.VITE_BASE,
);

/** نشانی نسبی → نشانی کامل با احترام به پایهٔ مسیر (جایگزین src="/...") */
export function asset(path: string): string {
  const raw = String(path ?? "").trim();
  if (!raw) return BASE || "/";
  if (/^[a-z][a-z0-9+.-]*:/i.test(raw) || raw.startsWith("//")) return raw;
  const clean = raw.replace(/^\/+/, "");
  return `${BASE}/${clean}`;
}

export const APP_ID =
  process.env.NEXT_PUBLIC_APP_ID ||
  process.env.VITE_APP_ID ||
  process.env.VITE_JOORCHIN_APP_ID ||
  process.env.JOORCHIN_APP_ID ||
  null;

export const SERVER_URL =
  process.env.NEXT_PUBLIC_JOORCHIN_SERVER_URL ||
  process.env.VITE_JOORCHIN_SERVER_URL ||
  process.env.JOORCHIN_SERVER_URL ||
  null;

/** پیام راه‌اندازی وقتی پیکربندی وجود ندارد (rule 6: بدون پیکربندی، بدون موفقیت ساختگی) */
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

let cached: AnyClient | null | undefined;

/** ساخت کلاینت SDK در سمت سرور (یک بار در هر process) */
export async function getJoorchinClient(token?: string): Promise<AnyClient | null> {
  const status = joorchinStatus();
  if (!status.configured) return null;
  // SDK فقط سمت سرور اجرا می‌شود (BYF: بدون runtime سرور در مرورگر)
  if (typeof window !== "undefined") return null;
  if (cached !== undefined && !token) return cached;

  try {
    const mod: any = await import("@joorchin/client-sdk");
    const createClient = mod?.createClient ?? mod?.default?.createClient;
    if (typeof createClient !== "function") throw new Error("createClient not found");

    const client = createClient({
      appId: status.appId!,
      serverUrl: status.serverUrl!,
      tokenStorageKey: "joorchin_lotka",
      token,
      refreshToken: process.env.JOORCHIN_REFRESH_TOKEN || undefined,
    });

    if (!token) cached = client;
    return client;
  } catch (err) {
    console.warn("[joorchin] init failed:", (err as Error)?.message);
    if (!token) cached = null;
    return null;
  }
}

/** خواندن جلسهٔ فعال از SDK (در صورت نبود، null) */
export async function getJoorchinSession(client: AnyClient | null) {
  if (!client?.auth?.getSession) return null;
  try {
    return await client.auth.getSession();
  } catch {
    return null;
  }
}

type PaymentResult = {
  url: string;
  ref: string;
  raw?: unknown;
};

/**
 * ساخت تراکنش پرداخت از طریق پلاگین ecommerce جورچین.
 * چون نام دقیق اکشن بستهٔ نسخهٔ استقرار متفاوت است، چند مسیر را به‌ترتیب
 * امتحان می‌کنیم و در نهایت null برمی‌گردانیم تا فروشگاه به حالت محلی برگردد.
 */
export async function createJoorchinPayment(
  client: AnyClient | null,
  input: {
    amount: number;
    currency: string;
    orderNumber: string;
    description: string;
    callbackUrl: string;
    customer?: { phone?: string; fullName?: string };
  },
): Promise<PaymentResult | null> {
  if (!client?.site?.plugin) return null;

  const attempts: (() => Promise<any>)[] = [
    () => client.site.plugin("ecommerce").action("createPayment", input),
    () => client.site.plugin("payments").action("create", input),
    () => client.site.plugin("ecommerce").action("payment/create", input),
    () => client.site.plugin("ecommerce").action("checkout", input),
  ];

  for (const run of attempts) {
    try {
      const res = await run();
      const url = res?.url ?? res?.paymentUrl ?? res?.redirectUrl ?? res?.link;
      const ref = res?.ref ?? res?.paymentId ?? res?.id ?? res?.authority;
      if (url && ref) return { url: String(url), ref: String(ref), raw: res };
    } catch {
      // مسیر بعدی را امتحان می‌کنیم
    }
  }
  return null;
}

/** همگام‌سازی وضعیت سفارش پس از بازگشت از درگاه */
export async function verifyJoorchinPayment(
  client: AnyClient | null,
  ref: string,
): Promise<{ ok: boolean; status: string } | null> {
  if (!client?.site?.plugin) return null;
  try {
    const res = await client.site.plugin("ecommerce").action("verifyPayment", { ref });
    return {
      ok: Boolean(res?.ok ?? res?.success ?? res?.paid),
      status: String(res?.status ?? (res?.paid ? "paid" : "pending")),
    };
  } catch {
    return null;
  }
}
