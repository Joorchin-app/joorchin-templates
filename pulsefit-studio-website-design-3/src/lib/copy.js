import { useI18n } from "@/lib/i18n-context.js";
import en from "@/locales/en.json";

const PERSIAN_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

const getPath = (node, path) => path.split(".").reduce((value, part) => (value == null ? undefined : value[part]), node);

/** Replaces {name}-style placeholders. */
export function fillTemplate(text, vars) {
  if (typeof text !== "string" || !vars) return text;
  return text.replace(/\{(\w+)\}/g, (match, key) => (key in vars ? String(vars[key]) : match));
}

/** Converts ASCII digits to Persian digits when the locale is Persian. */
export function localDigits(value, locale) {
  const text = String(value);
  return locale === "fa" ? text.replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)]) : text;
}

/**
 * Localised page copy. Falls back to English when a Persian key is
 * missing, so an untranslated string never shows a raw key.
 */
export function useCopy() {
  const { t, locale } = useI18n();
  const copy = (key, vars) => {
    let text = t(key);
    if (text === key) text = getPath(en, key) ?? key;
    return fillTemplate(text, vars);
  };
  const fa = locale === "fa";
  return {
    t: copy,
    locale,
    fa,
    dir: fa ? "rtl" : "ltr",
    num: (n) => new Intl.NumberFormat(fa ? "fa-IR" : "en-US").format(n),
    digits: (value) => localDigits(value, locale),
    money: (n) => (fa ? `${localDigits(new Intl.NumberFormat("fa-IR").format(n), locale)} ${copy("common.usd")}` : `${copy("common.usd")}${new Intl.NumberFormat("en-US").format(n)}`),
  };
}
