/**
 * Danjeh Home shared site helpers: bilingual text resolution, safe image
 * resolution, filtering and contact-link builders used across the pages.
 */
import { useQuery } from "@tanstack/react-query";
import { APP_ID, getClient, isHosted } from "@/lib/joorchin-sdk";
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
  const wanted = [entry.slug, text(entry.label ?? entry, "fa"), text(entry.label ?? entry, "en")]
    .filter(Boolean)
    .map((s) => String(s).trim().toLowerCase());
  const labels = [item?.[primaryKey], ...(Array.isArray(item?.tags) ? item.tags : [])];
  return labels.some((l) => {
    const fa = text(l, "fa").trim().toLowerCase();
    const en = text(l, "en").trim().toLowerCase();
    return (fa && wanted.includes(fa)) || (en && wanted.includes(en));
  });
}

const isDirectUrl = (value) =>
  /^(https?:)?\/\//.test(value) || value.startsWith("data:") || value.startsWith("/");

const UUID_ASSET = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}(\.[a-z0-9]+)?$/i;

/**
 * Images uploaded from the dashboard are stored as an asset permalink
 * ("/assets/<id>", "assets/<id>" or a bare "<id>"); those need the app-scoped
 * API prefix to load. Full URLs and already-prefixed paths pass through.
 */
function uploadedUrl(value) {
  const appId = import.meta.env.VITE_APP_ID || "";
  if (!appId) return value;
  const prefix = `/api/v1/apps/${encodeURIComponent(appId)}`;
  if (UUID_ASSET.test(value)) return `${prefix}/assets/${value}`;
  if (value.startsWith("/assets/")) return `${prefix}${value}`;
  if (value.startsWith("assets/")) return `${prefix}/${value}`;
  return value;
}

/* ---- Dashboard-managed image replacements (`site_image` model) ---------- */

const IMAGE_CACHE_KEY = `danjeh_site_images:${APP_ID || "local"}`;

function readCachedImages() {
  if (!isHosted || typeof localStorage === "undefined") return {};
  try {
    const raw = localStorage.getItem(IMAGE_CACHE_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

let imageOverrides = readCachedImages();
let overridesVersion = 0;

/**
 * Fetch `site_image` rows via `@joorchin/client-sdk`, cache them locally for
 * instant first-paint on repeat visits, and return a version number that
 * increments whenever rows arrive so pages re-render.
 */
export function useSiteImagesVersion() {
  const { data } = useQuery({
    queryKey: ["joorchin", "sdk", APP_ID, "entities", "site_image", "all"],
    queryFn: async () => {
      const client = await getClient();
      const rows = await client.entities.site_image.list(undefined, 200);
      const next = {};
      for (const row of Array.isArray(rows) ? rows : []) {
        if (row?.key && row?.image) next[row.key] = String(row.image);
      }
      imageOverrides = next;
      try {
        localStorage.setItem(IMAGE_CACHE_KEY, JSON.stringify(next));
      } catch {
        /* private mode or quota exceeded */
      }
      overridesVersion += 1;
      return overridesVersion;
    },
    enabled: isHosted,
    staleTime: 30_000,
  });
  return data ?? overridesVersion;
}

/**
 * Resolve an image value to a URL from `site_image` or direct/asset URLs.
 * Never falls back to bundled sample images; returns the neutral placeholder
 * while loading or when absent.
 */
export function img(key) {
  if (!key) return placeholder();
  const value = String(key);
  const replacement = imageOverrides[value];
  if (replacement) {
    if (isDirectUrl(replacement) || UUID_ASSET.test(replacement) || /^assets\//.test(replacement)) {
      return uploadedUrl(replacement);
    }
  }
  if (isDirectUrl(value) || UUID_ASSET.test(value) || /^assets\//.test(value)) {
    return uploadedUrl(value);
  }
  return placeholder();
}

function placeholder() {
  return "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='1' height='1'/%3E";
}

/** Keyword search over bilingual title/location/category/name fields. */
export function matchesQuery(item, query, lang) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return true;
  return [item.title, item.location, item.category, item.fabric, item.name, item.collection]
    .map((f) => text(f, lang))
    .some((s) => s.toLowerCase().includes(q));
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
