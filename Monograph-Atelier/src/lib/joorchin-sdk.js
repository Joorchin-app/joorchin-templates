import {
  APP_ID,
  createEntity,
  deleteEntity,
  listEntities,
  updateEntity,
} from "@/api/joorchin";
import { getPreviewToken, isOwnerStudioPreview } from "@/api/auth";
import {
  clearAuthToken,
  hasAuthToken,
  loginAdminWithPassword,
  me,
  requestAdminOtp,
  setAuthToken,
  verifyAdminOtp,
} from "@/api/plugins/auth";

/**
 * Monograph Atelier — the site's single backend identity seam.
 *
 * Everything the site needs about "are we connected to a Joorchin app" comes
 * from here, and the value itself is supplied by the delivered SDK
 * (`@/api/joorchin` exports `APP_ID`), never read from `import.meta.env` by
 * site code. Reads and writes go through the delivered SDK files
 * (`@/api/joorchin`, `@/api/auth`, `@/api/backoffice/client`,
 * `@/api/plugins/*`); this module builds no transport, API origin or token
 * storage of its own.
 *
 * - **Same origin.** The delivered SDK calls relative `/api/...` paths on this
 *   origin, so preview containers and the local Vite proxy keep working with
 *   no API host configured here.
 * - **Sessions.** Tokens live in the delivered auth helpers
 *   (`@/api/plugins/auth`), shared with the platform preview — no second
 *   storage mechanism.
 * - **No identity, no backend.** Without an app id the site is a local
 *   preview: callers fall back to their empty/demo states instead of
 *   pretending to talk to a backend.
 */

/** True when the site runs inside a Joorchin-hosted app. */
export function isJoorchinConfigured() {
  return Boolean(APP_ID);
}

export function getAppId() {
  return APP_ID;
}

/** Origin the delivered SDK calls (direct dev origin when set by vite.dev.config.js, else same origin). */
export function getApiServerUrl() {
  if (typeof window === "undefined") return "";
  return window.__JOORCHIN_DEV_API_ORIGIN__ || window.location.origin;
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

export {
  buildAppAssetPath,
  listStudioAssets,
  uploadStudioAsset,
} from "@/features/dashboard/studio-assets";

function requireAppId() {
  if (!APP_ID) throw new Error("شناسه برنامه (Joorchin app id) تنظیم نشده است.");
}

export async function listModel(model, { filter, sort, limit, skip } = {}) {
  requireAppId();
  return listEntities(model, { filter, sort, limit, skip });
}

export async function createModel(model, data) {
  requireAppId();
  return createEntity(model, data);
}

export async function updateModel(model, id, data) {
  requireAppId();
  return updateEntity(model, id, data);
}

export async function deleteModel(model, id) {
  requireAppId();
  return deleteEntity(model, id);
}


/** Owner/staff session facade over the delivered auth plugin. */
export const sdkAuth = {
  hasSession() {
    if (typeof window === "undefined") return false;
    if (isOwnerStudioPreview() && getPreviewToken()) {
      if (!hasAuthToken()) setAuthToken(getPreviewToken());
      return true;
    }
    return hasAuthToken();
  },
  async getSession() {
    return me();
  },
  async me() {
    return me();
  },
  async requestStaffOtp(phone) {
    return requestAdminOtp(phone);
  },
  async loginStaffViaPhoneOtp(phone, otpCode) {
    return verifyAdminOtp(phone, otpCode);
  },
  async loginStaffWithPassword(phone, password) {
    return loginAdminWithPassword(phone, password);
  },
  async logout() {
    clearAuthToken();
  },
  clearSession() {
    clearAuthToken();
  },
};
