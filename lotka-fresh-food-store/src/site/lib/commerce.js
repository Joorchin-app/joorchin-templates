import { getAssetUrl } from "@/api/plugins/media";
import { formatMoney } from "@/lib/money";

export function asRows(value) {
  if (Array.isArray(value)) return value;
  if (Array.isArray(value?.items)) return value.items;
  if (Array.isArray(value?.results)) return value.results;
  if (Array.isArray(value?.data)) return value.data;
  return [];
}

export function imageSource(value) {
  if (!value) return "";
  if (typeof value === "object") {
    return imageSource(value.url ?? value.src ?? value.permalink ?? value.file ?? value.path);
  }
  const raw = String(value).trim();
  if (!raw) return "";
  if (/^(?:https?:|data:|blob:|\/)/i.test(raw)) return raw;
  return getAssetUrl(raw);
}

export function productImage(product) {
  const images = Array.isArray(product?.images) ? product.images : [];
  const gallery = Array.isArray(product?.gallery) ? product.gallery : [];
  return imageSource(images[0] ?? gallery[0]?.url ?? gallery[0]?.permalink ?? product?.image);
}

export function translatedProduct(product, translations, locale) {
  const copy = (translations || []).find((row) => String(row.productId) === String(product?._id) && row.published !== false);
  const english = locale === "en";
  return {
    title: String((english ? copy?.titleEn : copy?.titleFa) || (english ? copy?.titleFa : copy?.titleEn) || product?.title || product?.name || ""),
    description: String((english ? copy?.descriptionEn : copy?.descriptionFa) || (english ? copy?.descriptionFa : copy?.descriptionEn) || product?.description || ""),
  };
}

export function productVariants(product) {
  return Array.isArray(product?.variants) ? product.variants.filter((row) => row && typeof row === "object") : [];
}

export function variantSku(variant) {
  return String(variant?.sku ?? variant?.variantId ?? "").trim();
}

export function variantLabel(variant, locale = "fa") {
  const localized = locale === "en" ? variant?.labelEn : variant?.labelFa;
  const attributes = variant?.attributes && typeof variant.attributes === "object"
    ? Object.entries(variant.attributes).map(([key, value]) => `${key}: ${value}`).join(" · ")
    : "";
  return String(localized || variant?.label || variant?.title || variant?.name || attributes || variantSku(variant) || "Option");
}

export function variantAvailable(variant) {
  if (variant?.active === false || variant?.enabled === false) return false;
  if (variant?.stock !== undefined && variant?.stock !== null && Number(variant.stock) <= 0) return false;
  return true;
}

export function productAvailable(product, variant) {
  if (!product || product.active === false) return false;
  if (variant) return variantAvailable(variant);
  if (product.stock !== undefined && product.stock !== null && Number(product.stock) <= 0) return false;
  return true;
}

export function productPrice(product, variant) {
  const value = variant?.price ?? product?.price;
  return Number.isFinite(Number(value)) ? Number(value) : null;
}

export function displayMoney(amount, currency, locale) {
  const code = String(currency || "IRR").toUpperCase();
  if (locale !== "en") return formatMoney(amount, code);
  const value = Number(amount) || 0;
  const label = code === "IRT" || code === "TOMAN" ? "toman" : code === "IRR" ? "IRR" : code;
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(value)} ${label}`;
}

export function isPickupMethod(method) {
  return method?.kind === "pickup" || Boolean(method?.pickupLocationId);
}

export function safeInternalPath(value, fallback = "/products") {
  const path = String(value || "").trim();
  const hasUnsafeCharacters = Array.from(path).some((character) => {
    const code = character.charCodeAt(0);
    return code <= 0x20 || code === 0x7f;
  });
  if (!path.startsWith("/") || path.startsWith("//") || path.includes("\\") || hasUnsafeCharacters) return fallback;
  return path;
}
