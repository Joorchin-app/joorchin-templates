/**
 * Haven i18n — site-owned locale provider.
 * The platform's I18nProvider only mounts when the i18n plugin is enabled in
 * the generated snapshot, so the site carries its own provider that reads the
 * same plugin-owned catalogues (src/locales/en.json + fa.json) and mirrors the
 * platform behavior: fa => documentElement.dir = "rtl", lang switching, t().
 */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";

const catalogs = { en, fa };
const STORAGE_KEY = "haven-locale";
const HavenI18nContext = createContext(null);

function lookup(catalog, key) {
  return String(key)
    .split(".")
    .reduce((node, part) => (node == null ? node : node[part]), catalog);
}

export function HavenI18nProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === "fa" ? "fa" : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* private mode */
    }
  }, [locale]);

  const value = useMemo(() => {
    const t = (key, vars) => {
      let s = lookup(catalogs[locale], key);
      if (s == null) s = lookup(catalogs.en, key);
      if (s == null) return key;
      if (vars) {
        for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, String(v));
      }
      return s;
    };
    return {
      locale,
      dir: locale === "fa" ? "rtl" : "ltr",
      setLocale,
      toggleLocale: () => setLocale((v) => (v === "fa" ? "en" : "fa")),
      t,
    };
  }, [locale]);

  return <HavenI18nContext.Provider value={value}>{children}</HavenI18nContext.Provider>;
}

export function useLang() {
  const ctx = useContext(HavenI18nContext);
  if (!ctx) throw new Error("useLang must be used within <HavenI18nProvider>");
  return ctx;
}

/** Resolve a bilingual data field ({en, fa}) for the active locale. */
export function fieldText(field, locale) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[locale] ?? field.en ?? "";
}
