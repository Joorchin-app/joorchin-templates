import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import en from "@/content/en.json";
import fa from "@/content/fa.json";

/**
 * Site-level bilingual state. The platform's own i18n plugin (src/platform/providers/i18n-provider.jsx)
 * is only mounted when that plugin is installed, so the site keeps its own small locale context that
 * works standalone and sets the document language/direction the delivered primitives read.
 */
const catalogs = { en, fa };
const STORAGE_KEY = "juno-park-locale";

export const LOCALES = [
  { code: "en", label: "EN", name: "English", dir: "ltr" },
  { code: "fa", label: "فا", name: "فارسی", dir: "rtl" },
];

function detectLocale() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored && catalogs[stored]) return stored;
  } catch {
    /* storage unavailable */
  }
  const language = (typeof navigator !== "undefined" && navigator.language) || "";
  return language.toLowerCase().startsWith("fa") ? "fa" : "en";
}

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [locale, setLocaleState] = useState(detectLocale);
  const dir = locale === "fa" ? "rtl" : "ltr";

  // Before first paint so the platform's Persian-first <html lang="fa" dir="rtl"> never flashes for English visitors.
  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = dir;
  }, [locale, dir]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, locale);
    } catch {
      /* ignore */
    }
  }, [locale]);

  const setLocale = useCallback((next) => {
    if (catalogs[next]) setLocaleState(next);
  }, []);

  const value = useMemo(() => ({ locale, dir, setLocale, c: catalogs[locale] || en }), [locale, dir, setLocale]);
  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error("useSite must be used within <SiteProvider>");
  return ctx;
}

/** Opening and closing quotation marks for a locale. */
export function quoteMarks(locale) {
  return locale === "fa" ? ["«", "»"] : ["“", "”"];
}
