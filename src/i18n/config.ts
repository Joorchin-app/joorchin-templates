import { en } from "./dictionaries/en";
import { fa } from "./dictionaries/fa";

export const LOCALES = ["en", "fa"] as const;
export type Locale = (typeof LOCALES)[number];

/** Persian is the primary market (as in the J-T starter), English is the fallback. */
export const DEFAULT_LOCALE: Locale = "fa";

export const LOCALE_META: Record<Locale, { label: string; short: string; dir: "ltr" | "rtl"; htmlLang: string; intl: string }> = {
  en: { label: "English", short: "EN", dir: "ltr", htmlLang: "en", intl: "en-US" },
  fa: { label: "فارسی", short: "FA", dir: "rtl", htmlLang: "fa", intl: "fa-IR" },
};

export const isLocale = (value: string | undefined): value is Locale =>
  value === "en" || value === "fa";

export const dirOf = (locale: Locale) => LOCALE_META[locale].dir;
export const intlOf = (locale: Locale) => LOCALE_META[locale].intl;

export type Dictionary = typeof en;

const dicts: Record<Locale, Dictionary> = { en, fa };

export const getDict = (locale: Locale): Dictionary => dicts[locale] ?? dicts.en;

/** Fill `{name}`-style placeholders in dictionary strings. */
export const tpl = (template: string, values: Record<string, string | number>) =>
  template.replace(/\{(\w+)\}/g, (_, key: string) => String(values[key] ?? ""));

/** Locale-aware number formatting — Persian uses Eastern-Arabic digits. */
export const num = (value: number, locale: Locale) =>
  new Intl.NumberFormat(intlOf(locale)).format(value);
