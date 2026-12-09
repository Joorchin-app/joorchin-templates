import { getPreviewToken, isOwnerStudioPreview } from "@/api/auth";
import { ASSET_IMAGE_MAX_BYTES, buildAssetServePath } from "@/lib/asset-url";

const DEFAULT_SERVER_URL = "https://api.joorchin.ai";
const APP_ID = String(
  import.meta.env.VITE_APP_ID || import.meta.env.VITE_JOORCHIN_APP_ID || "",
).trim();
const TOKEN_STORAGE_KEY = APP_ID ? `joorchin_${APP_ID}` : "joorchin_monograph_atelier";

const CONFIGURED_SERVER_URL = String(
  import.meta.env.VITE_JOORCHIN_SERVER_URL || DEFAULT_SERVER_URL,
)
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api\/v1$/i, "");

function resolveClientServerUrl() {
  if (
    import.meta.env.DEV &&
    typeof window !== "undefined" &&
    window.location?.origin &&
    import.meta.env.VITE_JOORCHIN_PROXY_API === "true"
  ) {
    // Optional opt-in: proxy `/api/v1` through Vite dev server when CORS is blocked.
    return window.location.origin;
  }
  return CONFIGURED_SERVER_URL || DEFAULT_SERVER_URL;
}

let clientPromise = null;

async function getJoorchinClient() {
  if (!clientPromise) {
    clientPromise = import("@joorchin/client-sdk").then(({ createClient }) =>
      createClient({
        appId: APP_ID || "unconfigured",
        serverUrl: resolveClientServerUrl(),
        tokenStorageKey: TOKEN_STORAGE_KEY,
      }),
    );
  }
  const client = await clientPromise;
  syncPreviewTokenIfNeeded(client);
  return client;
}

function syncPreviewTokenIfNeeded(client) {
  if (!APP_ID || !isOwnerStudioPreview()) return;
  const previewToken = getPreviewToken();
  const current = client.auth.getSession();
  if (previewToken && !current?.accessToken) {
    client.auth.setToken(previewToken, false);
  }
}

export function isJoorchinConfigured() {
  return Boolean(APP_ID);
}

export function getAppId() {
  return APP_ID;
}

export function getApiServerUrl() {
  return CONFIGURED_SERVER_URL || DEFAULT_SERVER_URL;
}

export function normalizeJoorchinError(error, fallback = "درخواست انجام نشد. لطفاً دوباره تلاش کنید.") {
  if (!error) return fallback;
  const status = error?.status ?? error?.response?.status;
  const data = error?.data ?? error?.response?.data;
  const serverMessage =
    typeof data === "object" && data !== null
      ? data?.error?.message || data?.message
      : undefined;

  if (typeof serverMessage === "string" && serverMessage.trim() && !/^\s*</.test(serverMessage)) {
    return serverMessage.trim();
  }
  if (status === 401) return "برای ادامه وارد حساب کاربری خود شوید.";
  if (status === 403) return "اجازه دسترسی به این بخش را ندارید.";
  if (status === 404) return "مورد درخواستی پیدا نشد.";
  if (status === 429) return "تعداد درخواست‌ها زیاد است. لطفاً کمی بعد دوباره تلاش کنید.";
  if (status >= 500) return "سرویس موقتاً در دسترس نیست. لطفاً چند لحظه دیگر دوباره تلاش کنید.";
  if (error instanceof Error && error.message && !/^\s*</.test(error.message)) {
    return error.message;
  }
  return fallback;
}

async function entityHandler(model) {
  if (!APP_ID) {
    throw new Error("شناسه برنامه (VITE_APP_ID) تنظیم نشده است.");
  }
  const client = await getJoorchinClient();
  const handler = client.entities?.[model];
  if (!handler) {
    throw new Error(`مدل ${model} در کلاینت در دسترس نیست.`);
  }
  return handler;
}

export async function listModel(model, { filter, sort, limit, skip } = {}) {
  const handler = await entityHandler(model);
  if (filter && Object.keys(filter).length > 0) {
    return handler.filter(filter, sort, limit, skip);
  }
  return handler.list(sort, limit, skip);
}

export async function createModel(model, data) {
  const handler = await entityHandler(model);
  return handler.create(data);
}

export async function updateModel(model, id, data) {
  const handler = await entityHandler(model);
  return handler.update(id, data);
}

export async function deleteModel(model, id) {
  const handler = await entityHandler(model);
  return handler.delete(id);
}

export function buildAppAssetPath(permalink, options) {
  if (!APP_ID) {
    throw new Error("شناسه برنامه (VITE_APP_ID) تنظیم نشده است.");
  }
  const clean = String(permalink || "").trim();
  if (!clean) return "";
  return `/api/v1/apps/${encodeURIComponent(APP_ID)}${buildAssetServePath(encodeURIComponent(clean), options)}`;
}

const ALLOWED_IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

export async function uploadStudioAsset(file, { alt } = {}) {
  if (!APP_ID) {
    throw new Error("شناسه برنامه (VITE_APP_ID) تنظیم نشده است.");
  }
  if (!file) {
    throw new Error("فایلی برای آپلود انتخاب نشده است.");
  }
  const isImage =
    (typeof file.type === "string" && file.type.startsWith("image/")) ||
    ALLOWED_IMAGE_EXT.test(file.name || "");
  if (!isImage) {
    throw new Error("فقط فایل‌های تصویری (JPG، PNG، WEBP، AVIF، GIF) مجاز هستند.");
  }
  if (file.size < 1) {
    throw new Error("فایل انتخاب‌شده خالی است.");
  }
  if (file.size > ASSET_IMAGE_MAX_BYTES) {
    throw new Error("حجم فایل تصویر نباید بیشتر از ۵۰ مگابایت باشد.");
  }

  const client = await getJoorchinClient();
  const uploaded = await client.backoffice.media.uploadAsset(
    file,
    alt ? String(alt).trim() : undefined,
  );
  return {
    permalink: uploaded.permalink,
    hostedName: uploaded.hostedName,
    url: buildAppAssetPath(uploaded.permalink),
    rawUrl: uploaded.url,
  };
}

export async function listStudioAssets(query = {}) {
  if (!APP_ID) {
    throw new Error("شناسه برنامه (VITE_APP_ID) تنظیم نشده است.");
  }
  const client = await getJoorchinClient();
  const response = await client.backoffice.media.listAssets(query);
  const rawList = Array.isArray(response)
    ? response
    : response?.assets || response?.items || response?.data || response?.results || [];

  return rawList
    .filter((item) => item && typeof item === "object")
    .map((item) => {
      const permalink =
        item.permalink ||
        (typeof item.hostedName === "string" ? item.hostedName.replace(/\.[^/.]+$/, "") : "");
      return {
        ...item,
        permalink,
        url: permalink ? buildAppAssetPath(permalink) : item.url || "",
      };
    })
    .filter((item) => Boolean(item.url));
}

export const sdkAuth = {
  hasSession() {
    if (isOwnerStudioPreview() && getPreviewToken()) return true;
    if (typeof window === "undefined") return false;
    try {
      return Boolean(window.localStorage.getItem(TOKEN_STORAGE_KEY));
    } catch {
      return false;
    }
  },
  async getSession() {
    const client = await getJoorchinClient();
    return client.auth.getSession();
  },
  async me() {
    const client = await getJoorchinClient();
    return client.auth.me();
  },
  async requestStaffOtp(phone) {
    const client = await getJoorchinClient();
    return client.auth.requestStaffOtp(phone);
  },
  async loginStaffViaPhoneOtp(phone, otpCode) {
    const client = await getJoorchinClient();
    return client.auth.loginStaffViaPhoneOtp(phone, otpCode);
  },
  async loginStaffWithPassword(phone, password) {
    const client = await getJoorchinClient();
    return client.auth.loginStaffWithPassword(phone, password);
  },
  async logout() {
    try {
      const client = await getJoorchinClient();
      await client.auth.logout();
    } catch {
      this.clearSession();
    }
  },
  clearSession() {
    if (typeof window !== "undefined") {
      try {
        window.localStorage.removeItem(TOKEN_STORAGE_KEY);
      } catch {
        /* ignore storage errors */
      }
    }
    if (clientPromise) {
      clientPromise.then((client) => client.auth.setToken("", true)).catch(() => {});
    }
  },
};
