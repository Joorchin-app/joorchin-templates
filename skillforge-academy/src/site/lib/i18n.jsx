import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/site/locales/en.json";
import fa from "@/site/locales/fa.json";
import { formatMoney } from "@/site/lib/money";
const LOCALES = ["en", "fa"];
const DEFAULT_LOCALE = "en";
const LOCALE_STORAGE_KEY = "skillforge.locale";
const catalogs = { en, fa };
class I18nUnavailableError extends Error {
  constructor(message = "i18n is temporarily unavailable") {
    super(message);
    this.name = "I18nUnavailableError";
  }
}
function createNullI18nValue() {
  return {
    locale: DEFAULT_LOCALE,
    unavailable: true,
    t: (key) => String(key ?? ""),
    setLocale: () => {
      throw new I18nUnavailableError();
    }
  };
}
const I18nContext = createContext(createNullI18nValue());
function isLocale(value) {
  return value === "en" || value === "fa";
}
function useI18n() {
  return useContext(I18nContext);
}
function lookup(key, locale) {
  let node = catalogs[locale];
  for (const part of key.split(".")) {
    if (!node || typeof node !== "object") return void 0;
    node = node[part];
  }
  return typeof node === "string" ? node : void 0;
}
function translate(locale, key) {
  return lookup(key, locale) ?? lookup(key, DEFAULT_LOCALE) ?? key;
}
function detectLocale() {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
  }
  return typeof navigator !== "undefined" && /^fa\b/i.test(navigator.language) ? "fa" : DEFAULT_LOCALE;
}
function I18nProvider({ children, defaultLocale = DEFAULT_LOCALE }) {
  const [locale, setLocale] = useState(() => {
    const early = typeof document !== "undefined" ? document.documentElement.lang : "";
    return isLocale(early) ? early : defaultLocale;
  });
  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);
  const value = useMemo(
    () => ({
      locale,
      unavailable: false,
      t: (key) => translate(locale, key),
      setLocale: (next) => {
        if (isLocale(next)) setLocale(next);
      }
    }),
    [locale]
  );
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
const bi = (en2, fa2) => ({ en: en2, fa: fa2 });
const pick = (value, locale) => locale === "fa" ? value.fa : value.en;
function fmt(template, params) {
  return template.replace(/\{(\w+)\}/g, (match, name) => Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match);
}
function formatNumber(value, locale, options) {
  return new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", options).format(value);
}
function fmtMinutes(min, locale) {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (locale === "fa") {
    const parts = [];
    if (h) parts.push(`${formatNumber(h, "fa")} \u0633\u0627\u0639\u062A`);
    if (m) parts.push(`${formatNumber(m, "fa")} \u062F\u0642\u06CC\u0642\u0647`);
    return parts.join(" \u0648 ") || "\u06F0 \u062F\u0642\u06CC\u0642\u0647";
  }
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}
function currentLocale() {
  const early = typeof document !== "undefined" ? document.documentElement.lang : "";
  return isLocale(early) ? early : detectLocale();
}
function tl(key, params) {
  const text = translate(currentLocale(), key);
  return params ? fmt(text, params) : text;
}
function useT() {
  const i18n = useI18n();
  const { locale } = i18n;
  return useMemo(
    () => ({
      locale,
      dir: locale === "fa" ? "rtl" : "ltr",
      isFa: locale === "fa",
      t: i18n.t,
      setLocale: i18n.setLocale,
      /** pick a bilingual content value */
      l: (value) => pick(value, locale),
      /** locale digits and grouping */
      n: (value, options) => formatNumber(value, locale, options),
      money: (usd) => formatMoney(usd, locale),
      minutes: (min) => fmtMinutes(min, locale)
    }),
    [i18n]
  );
}
export {
  DEFAULT_LOCALE,
  I18nContext,
  I18nProvider,
  I18nUnavailableError,
  LOCALES,
  LOCALE_STORAGE_KEY,
  bi,
  createNullI18nValue,
  currentLocale,
  detectLocale,
  fmt,
  fmtMinutes,
  formatNumber,
  isLocale,
  pick,
  tl,
  translate,
  useI18n,
  useT
};
