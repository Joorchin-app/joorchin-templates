import { APP_ID } from "@/api/joorchin";
import { backofficeFetch, BACKOFFICE_APP_BASE } from "@/api/backoffice/client";
import { getAssetUrl, normalizeUploadResult } from "@/api/plugins/media";
import { ASSET_IMAGE_MAX_BYTES } from "@/lib/asset-url";

/** App-scoped URL for a stored asset permalink, via the delivered media plugin. */
export function buildAppAssetPath(permalink, options) {
  if (!APP_ID) throw new Error("شناسه برنامه (Joorchin app id) تنظیم نشده است.");
  const clean = String(permalink || "").trim();
  if (!clean) return "";
  return getAssetUrl(clean, options);
}

const ALLOWED_IMAGE_EXT = /\.(png|jpe?g|webp|avif|gif|svg)$/i;

export async function uploadStudioAsset(file, { alt } = {}) {
  if (!APP_ID) throw new Error("شناسه برنامه (Joorchin app id) تنظیم نشده است.");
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

  const body = new FormData();
  body.append("files", file);
  if (alt) body.append("alt", String(alt).trim());
  const raw = await backofficeFetch(`${BACKOFFICE_APP_BASE}/assets/upload`, {
    method: "POST",
    body,
  });
  const uploaded = normalizeUploadResult(raw, file);
  return {
    permalink: uploaded.permalink,
    hostedName: uploaded.hostedName,
    url: uploaded.url,
    rawUrl: uploaded.url,
  };
}

export async function listStudioAssets(query = {}) {
  if (!APP_ID) throw new Error("شناسه برنامه (Joorchin app id) تنظیم نشده است.");
  const params = new URLSearchParams();
  if (query.limit != null) params.set("limit", String(query.limit));
  if (query.skip != null) params.set("skip", String(query.skip));
  if (query.sort) params.set("sort", String(query.sort));
  const qs = params.toString();
  const raw = await backofficeFetch(`${BACKOFFICE_APP_BASE}/assets${qs ? `?${qs}` : ""}`);
  const rawList = Array.isArray(raw)
    ? raw
    : raw?.assets || raw?.items || raw?.data || raw?.results || [];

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
