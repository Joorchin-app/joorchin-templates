/**
 * Danjeh Home shared site helpers: bilingual text resolution, safe image
 * resolution, filtering and contact-link builders used across the pages.
 */
import { useEffect, useSyncExternalStore } from "react";
import { image } from "@/lib/images";
import { getAuthHeaders } from "@/api/auth";
import { getClient, isHosted } from "@/lib/joorchin-sdk";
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

let imageOverrides = {};
let overridesVersion = 0;
let overridesStarted = false;
const overrideListeners = new Set();

/**
 * Every bundled image the site shows, keyed like the `site_image.key` enum.
 * When the signed-in owner opens the site, any key without a dashboard row gets
 * one (holding the current image) so all site images appear in the dashboard
 * and can be replaced there. Anonymous visitors never write, so this is a
 * silent no-op for them.
 */
const SEED_KEYS = [
  "hero", "intro-main", "intro-small", "studio",
  "curtain-hero", "curtain-sheer", "curtain-blackout",
  "fabric-satin", "fabric-linen", "fabric-silk", "fabric-velvet",
  "project-villa", "project-living", "project-kitchen", "project-bedroom", "project-cafe", "project-house",
  "service-architecture", "service-interior", "service-renovation", "service-curtain",
  "team-1", "team-2", "team-3", "team-4",
  "drawing-plan", "sketch-concept", "render-3d", "construction", "moodboard", "before-room",
];

async function seedOwnerImageRows() {
  if (!isHosted || typeof sessionStorage === "undefined") return;
  if (!Object.keys(getAuthHeaders()).length) return; // anonymous visitor
  const flag = `danjeh.siteImagesSeeded:${import.meta.env.VITE_APP_ID}`;
  if (sessionStorage.getItem(flag)) return;
  sessionStorage.setItem(flag, "1");
  try {
    const client = await getClient();
    // Owner session: the unfiltered list also returns unpublished rows, so a
    // row the owner switched off is not recreated.
    const existing = await client.entities.site_image.list(undefined, 200);
    const have = new Set((Array.isArray(existing) ? existing : []).map((row) => row?.key));
    for (const key of SEED_KEYS) {
      if (have.has(key)) continue;
      let url = "";
      try {
        url = image(key);
      } catch {
        continue;
      }
      await client.entities.site_image.create({ key, image: url, published: true });
    }
  } catch {
    /* not an owner session (or offline) — nothing to seed */
  }
}

function loadImageOverrides() {
  if (overridesStarted || !isHosted) return;
  overridesStarted = true;
  seedOwnerImageRows();
  getClient()
    .then((client) => client.entities.site_image.filter({ published: true }, undefined, 200))
    .then((rows) => {
      const next = {};
      for (const row of Array.isArray(rows) ? rows : []) {
        if (row?.key && row?.image && row.published !== false) next[row.key] = String(row.image);
      }
      if (!Object.keys(next).length) return;
      imageOverrides = next;
      overridesVersion += 1;
      overrideListeners.forEach((notify) => notify());
    })
    .catch(() => {
      /* keep the bundled images when the list cannot be read */
    });
}

const subscribeOverrides = (notify) => {
  overrideListeners.add(notify);
  return () => overrideListeners.delete(notify);
};

/**
 * Subscribe a component to dashboard image replacements. Returns a version
 * number that changes when replacements arrive; use it in a React key so the
 * page re-renders with the new images.
 */
export function useSiteImagesVersion() {
  useEffect(() => {
    loadImageOverrides();
  }, []);
  return useSyncExternalStore(subscribeOverrides, () => overridesVersion, () => 0);
}

/**
 * Resolve an image value to a URL: absolute URLs (entered or uploaded by
 * administrators) are used as-is; declared asset keys first look for a
 * dashboard replacement (`site_image`), then go through image(). A missing or
 * not-yet-imported key falls back to the neutral placeholder instead of
 * breaking the page.
 */
export function img(key, options) {
  if (!key) return placeholder();
  const value = String(key);
  // A dashboard replacement (site_image) wins over the bundled image of the same key.
  const replacement = imageOverrides[value];
  if (replacement) {
    if (isDirectUrl(replacement) || UUID_ASSET.test(replacement) || /^assets\//.test(replacement)) {
      return uploadedUrl(replacement);
    }
    // The row holds a declared asset key rather than an uploaded file.
    if (replacement !== value) {
      try {
        return image(replacement, options);
      } catch {
        /* fall through to the bundled image */
      }
    }
  }
  if (isDirectUrl(value) || UUID_ASSET.test(value)) return uploadedUrl(value);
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
