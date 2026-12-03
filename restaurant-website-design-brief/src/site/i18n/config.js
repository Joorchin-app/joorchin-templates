const LOCALES = ["en", "fa"];
const DEFAULT_LOCALE = "en";
const LOCALE_COOKIE = "eo_locale";
const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;
const DIRECTION = {
  en: "ltr",
  fa: "rtl"
};
const LOCALE_LABEL = {
  en: "English",
  fa: "\u0641\u0627\u0631\u0633\u06CC"
};
const LOCALE_SHORT = {
  en: "EN",
  fa: "FA"
};
const HTML_LANG = {
  en: "en",
  fa: "fa-IR"
};
const isLocale = (value) => typeof value === "string" && LOCALES.includes(value);
const normalizeLocale = (value) => isLocale(value) ? value : DEFAULT_LOCALE;
const otherLocale = (locale) => locale === "fa" ? "en" : "fa";
export {
  DEFAULT_LOCALE,
  DIRECTION,
  HTML_LANG,
  LOCALES,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  LOCALE_LABEL,
  LOCALE_SHORT,
  isLocale,
  normalizeLocale,
  otherLocale
};
