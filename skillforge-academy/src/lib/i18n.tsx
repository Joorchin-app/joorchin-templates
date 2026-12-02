import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";
import { formatMoney } from "@/lib/money";

/**
 * Bilingual (EN / FA) runtime for SkillForge Academy.
 *
 * Public contract — identical in shape to `useI18n()` on the J-T native Joorchin
 * starter, so pages written here work unchanged on that scaffold:
 *
 *   const { locale, setLocale, unavailable, t } = useI18n();
 *
 * - `t("a.b.c")` resolves a dot-separated key against the nested catalogues in
 *   `src/locales/{en,fa}.json`, falling back to English and then to the key.
 * - The active locale is reflected on <html lang dir> ("fa" -> rtl).
 *
 * This file is this project's own implementation; no starter source is copied
 * (Joorchin SDK License 1.0 restricts that material to Joorchin-connected apps).
 */

export type Locale = "en" | "fa";
export const LOCALES: readonly Locale[] = ["en", "fa"];
export const DEFAULT_LOCALE: Locale = "en";
/** The starter's provider keeps locale in component state only; persistence is app-level. */
export const LOCALE_STORAGE_KEY = "skillforge.locale";

const catalogs: Record<Locale, unknown> = { en, fa };

export interface I18nValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  unavailable: boolean;
  t: (key: string) => string;
}

export class I18nUnavailableError extends Error {
  constructor(message = "i18n is temporarily unavailable") {
    super(message);
    this.name = "I18nUnavailableError";
  }
}

/** Reads degrade (t returns the key); writes throw. Used by the top-level error boundary. */
export function createNullI18nValue(): I18nValue {
  return {
    locale: DEFAULT_LOCALE,
    unavailable: true,
    t: (key) => String(key ?? ""),
    setLocale: () => {
      throw new I18nUnavailableError();
    },
  };
}

/* The default is the null value (t returns the key), so a component rendered outside the provider
   degrades instead of crashing. */
export const I18nContext = createContext<I18nValue>(createNullI18nValue());

export function isLocale(value: unknown): value is Locale {
  return value === "en" || value === "fa";
}

export function useI18n(): I18nValue {
  return useContext(I18nContext);
}

function lookup(key: string, locale: Locale): string | undefined {
  let node: unknown = catalogs[locale];
  for (const part of key.split(".")) {
    if (!node || typeof node !== "object") return undefined;
    node = (node as Record<string, unknown>)[part];
  }
  return typeof node === "string" ? node : undefined;
}

export function translate(locale: Locale, key: string): string {
  return lookup(key, locale) ?? lookup(key, DEFAULT_LOCALE) ?? key;
}

/** Initial locale: the saved choice, else the browser language, else English. */
export function detectLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (isLocale(saved)) return saved;
  } catch {
    /* storage may be unavailable */
  }
  return (typeof navigator !== "undefined" && /^fa\b/i.test(navigator.language)) ? "fa" : DEFAULT_LOCALE;
}

export function I18nProvider({ children, defaultLocale = DEFAULT_LOCALE }: { children: ReactNode; defaultLocale?: Locale }) {
  // <html lang> is set before first paint by index.html, so there is no LTR flash for Persian visitors.
  const [locale, setLocale] = useState<Locale>(() => {
    const early = typeof document !== "undefined" ? document.documentElement.lang : "";
    return isLocale(early) ? early : defaultLocale;
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);

  const value = useMemo<I18nValue>(
    () => ({
      locale,
      unavailable: false,
      t: (key) => translate(locale, key),
      setLocale: (next) => {
        if (isLocale(next)) setLocale(next);
      },
    }),
    [locale],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* App-level helpers on top of the contract                            */
/* ------------------------------------------------------------------ */

/** A bilingual content value. Every textual field in src/data is one of these. */
export interface L {
  en: string;
  fa: string;
}

export const bi = (en: string, fa: string): L => ({ en, fa });

export const pick = (value: L, locale: Locale): string => (locale === "fa" ? value.fa : value.en);

/** Replaces `{name}` tokens in a catalogue string. */
export function fmt(template: string, params: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, name: string) => (Object.prototype.hasOwnProperty.call(params, name) ? String(params[name]) : match));
}

export function formatNumber(value: number, locale: Locale, options?: Intl.NumberFormatOptions): string {
  return new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", options).format(value);
}

/** "6h 30m" / "۲ ساعت و ۳۰ دقیقه" */
export function fmtMinutes(min: number, locale: Locale): string {
  const h = Math.floor(min / 60);
  const m = min % 60;
  if (locale === "fa") {
    const parts: string[] = [];
    if (h) parts.push(`${formatNumber(h, "fa")} ساعت`);
    if (m) parts.push(`${formatNumber(m, "fa")} دقیقه`);
    return parts.join(" و ") || "۰ دقیقه";
  }
  if (h === 0) return `${m} min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${m}m`;
}

/** Locale for non-component code (document titles, error boundaries). */
export function currentLocale(): Locale {
  const early = typeof document !== "undefined" ? document.documentElement.lang : "";
  return isLocale(early) ? early : detectLocale();
}

/** `t()` for non-component code. */
export function tl(key: string, params?: Record<string, string | number>): string {
  const text = translate(currentLocale(), key);
  return params ? fmt(text, params) : text;
}

/** Everything a component needs: the contract values plus locale-bound formatters. */
export function useT() {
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
      l: (value: L) => pick(value, locale),
      /** locale digits and grouping */
      n: (value: number, options?: Intl.NumberFormatOptions) => formatNumber(value, locale, options),
      money: (usd: number) => formatMoney(usd, locale),
      minutes: (min: number) => fmtMinutes(min, locale),
    }),
    [i18n],
  );
}
