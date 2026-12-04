/**
 * Danjeh Home i18n — site-owned locale provider.
 * The platform's I18nProvider only mounts when the i18n plugin is enabled in
 * the generated snapshot, so the site carries its own provider that reads the
 * same plugin-owned catalogues (src/locales/en.json + fa.json) and mirrors the
 * platform behavior: fa => documentElement.dir = "rtl", lang switching, t().
 * This studio site is Persian-first, so the default locale is "fa".
 */
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";

const catalogs = { en, fa };
const STORAGE_KEY = "danjeh-locale";
const DanjehI18nContext = createContext(null);

function lookup(catalog, key) {
  return String(key)
    .split(".")
    .reduce((node, part) => (node == null ? node : node[part]), catalog);
}

export function DanjehI18nProvider({ children }) {
  const [locale, setLocale] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored === "en" || stored === "fa" ? stored : "fa";
    } catch {
      return "fa";
    }
  });

  useEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
    root.classList.toggle("is-fa", locale === "fa");
    try {
      localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* private mode */
    }
  }, [locale]);

  const value = useMemo(() => {
    const t = (key, vars) => {
      let s = lookup(catalogs[locale], key);
      if (s == null) s = lookup(catalogs.fa, key);
      if (s == null) s = lookup(catalogs.en, key);
      if (s == null) return key;
      if (vars) {
        for (const [k, v] of Object.entries(vars))
          s = s.replaceAll(`{${k}}`, String(v));
      }
      return s;
    };
      return {
        locale,
        dir: locale === "fa" ? "rtl" : "ltr",
        setLocale,
        toggleLocale: () => setLocale((v) => (v === "fa" ? "en" : "fa")),
        t,
        tArray: (key, fallback = []) => {
          const value = lookup(catalogs[locale], key);
          const arr = Array.isArray(value) ? value : Array.isArray(lookup(catalogs.fa, key)) ? lookup(catalogs.fa, key) : Array.isArray(lookup(catalogs.en, key)) ? lookup(catalogs.en, key) : fallback;
          return Array.isArray(arr) ? arr : fallback;
        },
      };
  }, [locale]);

  return (
    <DanjehI18nContext.Provider value={value}>
      {children}
    </DanjehI18nContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(DanjehI18nContext);
  if (!ctx) throw new Error("useLang must be used within <DanjehI18nProvider>");
  return ctx;
}

/** Resolve a bilingual data field ({en, fa}) or plain string for the active locale. */
export function fieldText(field, locale) {
  if (field == null) return "";
  if (typeof field === "string") return field;
  return field[locale] ?? field.fa ?? field.en ?? "";
}
