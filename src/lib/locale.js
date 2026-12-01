/** Language preference helpers for the site (EN / FA). */

export const LOCALE_STORAGE_KEY = "pulsefit-locale";
export const LOCALES = ["en", "fa"];

/** Saved choice wins; otherwise Persian browsers get Persian, everyone else English. */
export function readInitialLocale() {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (LOCALES.includes(saved)) return saved;
  } catch {
    /* storage can be blocked; fall through */
  }
  if (typeof navigator !== "undefined" && /^fa\b/i.test(navigator.language || "")) return "fa";
  return "en";
}

export function saveLocale(locale) {
  try {
    window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    /* ignore */
  }
}
