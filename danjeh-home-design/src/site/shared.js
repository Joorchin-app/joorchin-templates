/**
 * Danjeh Home shared site helpers: bilingual text resolution and small
 * filtering/format utilities used across the site pages and sections.
 */
import { image } from "@/lib/images";
import { fmtNum } from "@/lib/danjeh-format";

/** Resolve a bilingual field ({en, fa}) or a plain string. */
export function text(field, lang) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[lang] ?? field.fa ?? field.en ?? "";
}

/** Resolve a bilingual field and render it with the locale's digits. */
export function numText(value, lang) {
  return fmtNum(value, lang);
}

/** Resolve a bilingual label entry (PROJECT_FILTERS / CURTAIN_FILTERS). */
export function filterLabel(entry, lang) {
  return text(entry, lang);
}

/** Filter cards by a bilingual category against the active filter entry. */
export function filterCards(cards, activeFilter, lang, key = "category") {
  const label = filterLabel(activeFilter, lang);
  const allLabel = filterLabel(allFilter, lang);
  if (!label || label === allLabel) return cards;
  return cards.filter((c) => text(c[key], lang) === label);
}

// The "all" filter entry — set once from the data module at import time.
let allFilter = { en: "All", fa: "همه" };
export function setAllFilter(entry) {
  allFilter = entry;
}

/** Small image key resolver for data images (declared assets). */
export function img(key) {
  return image(key);
}

/** Keyword search over bilingual title/location/category/name fields. */
export function matchesQuery(item, query, lang) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) return true;
  return [item.title, item.location, item.category, item.fabric, item.name]
    .map((f) => text(f, lang))
    .some((v) => v.toLowerCase().includes(q));
}

/** Convert a locale-digit string (e.g. "۴۲۰") back to a number for math. */
export function toNumber(value) {
  const normalized = String(value ?? "")
    .replace(/[۰۱۲۳۴۵۶۷۸۹]/g, (d) => "0123456789".charAt(Number(d.charCodeAt(0) - 0x06f0)))
    .replace(/[٠١٢٣٤٥٦٧٨٩]/g, (d) => "0123456789".charAt(Number(d.charCodeAt(0) - 0x0660)));
  const n = Number(normalized);
  return Number.isFinite(n) ? n : 0;
}
