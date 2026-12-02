/**
 * Terra & Thread author-owned locale provider (EN/FA).
 *
 * The scaffold's platform i18n plugin is activation-managed by the platform
 * (src/config/plugins.js is a DB snapshot, "do not hand-edit"), so the store
 * ships its own tiny provider that reads the SAME plugin catalogue files
 * (src/locales/en.json + fa.json) and drives <html lang/dir> the same way.
 * If the owner later enables the platform i18n plugin, these catalogues serve
 * both implementations unchanged.
 */
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";

const CATALOGS = { en, fa };
const LOCALE_KEY = "tt-locale";
const LocaleContext = createContext(null);

function readStoredLocale() {
  try {
    const saved = window.localStorage.getItem(LOCALE_KEY);
    if (saved === "en" || saved === "fa") return saved;
  } catch {
    /* storage can be sandboxed — fall through to default */
  }
  return "fa"; // Persian-first, matching the platform scaffold
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(readStoredLocale);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
    try {
      window.localStorage.setItem(LOCALE_KEY, locale);
    } catch {
      /* non-persistent preview is fine */
    }
  }, [locale]);

  const setLocale = useCallback((next) => setLocaleState(next === "fa" ? "fa" : "en"), []);

  const t = useCallback(
    (key, vars) => {
      let node = CATALOGS[locale] || CATALOGS.fa;
      for (const part of String(key).split(".")) node = node?.[part];
      let out = node === undefined || node === null ? String(key) : node;
      out = String(out);
      if (vars) {
        for (const [k, v] of Object.entries(vars)) out = out.split(`{${k}}`).join(String(v));
      }
      return out;
    },
    [locale],
  );

  const num = useCallback(
    (n) => new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US").format(Number(n) || 0),
    [locale],
  );

  const value = useMemo(
    () => ({
      locale,
      dir: locale === "fa" ? "rtl" : "ltr",
      setLocale,
      t,
      num,
    }),
    [locale, setLocale, t, num],
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useT() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error("useT must be used within <LocaleProvider>");
  return ctx;
}
