/**
 * Locale registry — mirrors the J-T starter's Persian-first defaults
 * (`src/lib/i18n-context.js`): locale `fa` renders RTL, `en` renders LTR.
 */
export const LOCALES = ["en", "fa"] as const;

export type Locale = (typeof LOCALES)[number];

/** English is the fallback; browsers asking for Persian are negotiated to `fa`. */
export const DEFAULT_LOCALE: Locale = "en";

export const LOCALE_COOKIE = "eo_locale" as const;

export const LOCALE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

export type Direction = "ltr" | "rtl";

export const DIRECTION: Record<Locale, Direction> = {
  en: "ltr",
  fa: "rtl",
};

export const LOCALE_LABEL: Record<Locale, string> = {
  en: "English",
  fa: "فارسی",
};

export const LOCALE_SHORT: Record<Locale, string> = {
  en: "EN",
  fa: "FA",
};

export const HTML_LANG: Record<Locale, string> = {
  en: "en",
  fa: "fa-IR",
};

export const isLocale = (value: unknown): value is Locale =>
  typeof value === "string" && (LOCALES as readonly string[]).includes(value);

export const normalizeLocale = (value: unknown): Locale => (isLocale(value) ? value : DEFAULT_LOCALE);

export const otherLocale = (locale: Locale): Locale => (locale === "fa" ? "en" : "fa");
