import { createContext, useContext } from "react";

/**
 * Pick a bilingual field from a dynamic Joorchin model record with clean fallback.
 * @param {Record<string, any> | null | undefined} row
 * @param {string} base
 * @param {"en" | "fa"} lang
 */
export function pickField(row, base, lang) {
  if (!row || typeof row !== "object") return "";
  const primary = lang === "fa" ? `${base}Fa` : `${base}En`;
  const secondary = lang === "fa" ? `${base}En` : `${base}Fa`;
  const val = row[primary] ?? row[secondary] ?? row[base];
  return val === undefined || val === null ? "" : val;
}

/**
 * Pick a bilingual string array field from a dynamic Joorchin record.
 * @param {Record<string, any> | null | undefined} row
 * @param {string} base
 * @param {"en" | "fa"} lang
 * @returns {string[]}
 */
export function pickList(row, base, lang) {
  const val = pickField(row, base, lang);
  if (Array.isArray(val)) return val.map((item) => String(item)).filter(Boolean);
  if (typeof val === "string" && val.trim()) {
    return val
      .split(/\r?\n/)
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

export const defaultSiteContext = {
  lang: /** @type {"en" | "fa"} */ ("en"),
  isRtl: false,
  theme: /** @type {"light" | "dark"} */ ("light"),
  setLang: /** @type {(next: "en" | "fa") => void} */ (() => {}),
  toggleLang: () => {},
  setTheme: /** @type {(next: "light" | "dark") => void} */ (() => {}),
  toggleTheme: () => {},
  pick: /** @type {(row: Record<string, any> | null | undefined, base: string) => any} */ ((row, base) =>
    pickField(row, base, "en")),
  pickList: /** @type {(row: Record<string, any> | null | undefined, base: string) => string[]} */ ((row, base) =>
    pickList(row, base, "en")),
  formatNumber: /** @type {(n: number | string) => string} */ ((n) =>
    new Intl.NumberFormat("en-US").format(Number(n))),
  formatMoney: /** @type {(n: number | string) => string} */ ((n) =>
    new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(Number(n))),
  formatDate: /** @type {(iso: string) => string} */ ((iso) => iso || ""),
};

export const SiteContext = createContext(defaultSiteContext);

export function useSite() {
  return useContext(SiteContext);
}
