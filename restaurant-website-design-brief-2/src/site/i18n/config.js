import { en } from "./dictionaries/en";
import { fa } from "./dictionaries/fa";
const LOCALES = ["en", "fa"];
const DEFAULT_LOCALE = "fa";
const LOCALE_META = {
  en: { label: "English", short: "EN", dir: "ltr", htmlLang: "en", intl: "en-US" },
  fa: { label: "\u0641\u0627\u0631\u0633\u06CC", short: "FA", dir: "rtl", htmlLang: "fa", intl: "fa-IR" }
};
const isLocale = (value) => value === "en" || value === "fa";
const dirOf = (locale) => LOCALE_META[locale].dir;
const intlOf = (locale) => LOCALE_META[locale].intl;
const dicts = { en, fa };
const getDict = (locale) => dicts[locale] ?? dicts.en;
const tpl = (template, values) => template.replace(/\{(\w+)\}/g, (_, key) => String(values[key] ?? ""));
const num = (value, locale) => new Intl.NumberFormat(intlOf(locale)).format(value);
export {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_META,
  dirOf,
  getDict,
  intlOf,
  isLocale,
  num,
  tpl
};
