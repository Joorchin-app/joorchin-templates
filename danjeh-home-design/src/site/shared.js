/**
 * Danjeh Home shared site helpers: bilingual text resolution, safe image
 * resolution, filtering and contact-link builders used across the pages.
 */
import { image } from "@/lib/images";
import { fmtNum } from "@/lib/danjeh-format";

/** Resolve a bilingual field ({en, fa}) or a plain string. */
export function text(field, lang) {
  if (field == null) return "";
  if (typeof field === "string" || typeof field === "number") return String(field);
  return field[lang] ?? field.fa ?? field.en ?? "";
}

/** Render a number with the locale's digits. */
export function numText(value, lang) {
  return fmtNum(value, lang);
}

/** Resolve a filter entry ({slug, label}) or a bare bilingual label. */
export function filterLabel(entry, lang) {
  return text(entry?.label ?? entry, lang);
}

/**
 * True when `item` belongs to the filter: its primary category/collection or
 * any of its tags carries the same label (in either language).
 */
export function matchesFilter(item, entry, primaryKey = "category") {
  if (!entry || entry.slug === "all") return true;
  const wanted = [text(entry.label ?? entry, "fa"), text(entry.label ?? entry, "en")].filter(Boolean);
  const labels = [item?.[primaryKey], ...(Array.isArray(item?.tags) ? item.tags : [])];
  return labels.some((l) => wanted.includes(text(l, "fa")) || wanted.includes(text(l, "en")));
}

/**
 * Resolve an image value to a URL: declared asset keys go through image();
 * absolute URLs (entered by administrators) are used as-is. A missing or
 * not-yet-imported key falls back to the neutral placeholder instead of
 * breaking the page.
 */
export function img(key, options) {
  if (!key) return placeholder();
  const value = String(key);
  if (/^(https?:)?\/\//.test(value) || value.startsWith("data:")) return value;
  try {
    return image(value, options);
  } catch {
    return placeholder();
  }
}

function placeholder() {
  return `${import.meta.env.BASE_URL || "/"}placeholder.svg`;
}

/** Keyword search over bilingual title/location/category/name fields. */
export function matchesQuery(item, query, lang) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return true;
  return [item.title, item.location, item.category, item.fabric, item.name, item.collection]
    .map((f) => text(f, lang))
    .some((v) => v.toLowerCase().includes(q));
}

/** Convert a locale-digit string (e.g. "۴۲۰") back to a number. */
export function toNumber(value) {
  const normalized = String(value ?? "")
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660));
  const n = Number(normalized);
  return Number.isFinite(n) ? n : 0;
}

/**
 * Attach a prefilled message to a plugin-built WhatsApp href. The href from
 * the contact-info plugin is used as given (it is already safe); only a
 * `text` query is appended, so a WhatsApp deep link is never rebuilt from a
 * raw value here.
 */
export function withMessage(href, message) {
  if (!href || !message) return href || undefined;
  return `${href}${href.includes("?") ? "&" : "?"}text=${encodeURIComponent(message)}`;
}

/** Map links for the studio pin. */
export function mapEmbedUrl(lat, lng) {
  const d = 0.012;
  const bbox = [lng - d, lat - d * 0.7, lng + d, lat + d * 0.7].join(",");
  return `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
}
export function mapDirectionsUrl(lat, lng) {
  return `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;
}
export function neshanUrl(lat, lng) {
  return `https://neshan.org/maps/@${lat},${lng},16z`;
}
