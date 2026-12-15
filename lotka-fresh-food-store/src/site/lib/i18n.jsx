import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";
import { I18nContext } from "@/lib/i18n-context";

const catalogs = { en, fa };
const STORAGE_KEY = "lotka-language";
const LanguageContext = createContext(null);

function storedLocale() {
  if (typeof window === "undefined") return "fa";
  try {
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}

function persistLocale(locale) {
  try {
    window.localStorage.setItem(STORAGE_KEY, locale);
  } catch {
    // Language remains available for the current page when storage is blocked.
  }
}

function interpolate(value, variables) {
  if (typeof value !== "string" || !variables || typeof variables !== "object") return value;
  return value.replace(/{{\s*([^\s}]+)\s*}}/g, (match, key) => String(variables[key] ?? match));
}

function makeValue(locale, setLocale, platformTranslate) {
  const normalizedLocale = locale === "fa" ? "fa" : "en";
  const t = (key, variables) => {
    let value;
    if (platformTranslate) value = platformTranslate(key);
    else value = String(key).split(".").reduce((node, part) => node?.[part], catalogs[normalizedLocale]);
    if (typeof value !== "string") return String(key);
    return interpolate(value, variables);
  };
  return {
    locale: normalizedLocale,
    dir: normalizedLocale === "fa" ? "rtl" : "ltr",
    setLocale,
    t,
    field(record, name, fallback = "") {
      const own = record?.[`${name}${normalizedLocale === "fa" ? "Fa" : "En"}`];
      const alternate = record?.[`${name}${normalizedLocale === "fa" ? "En" : "Fa"}`];
      return String(own || alternate || fallback || "");
    },
  };
}

function PlatformLanguageAdapter({ platform, children }) {
  const locale = platform.locale === "fa" ? "fa" : "en";
  const setLocale = platform.setLocale;
  const synchronized = useRef(false);
  const previousLocale = useRef(locale);

  useEffect(() => {
    if (synchronized.current) return;
    synchronized.current = true;
    const preferred = storedLocale();
    if (preferred !== locale) setLocale(preferred);
  }, [locale, setLocale]);
  useEffect(() => {
    if (previousLocale.current !== locale) persistLocale(locale);
    previousLocale.current = locale;
  }, [locale]);

  const value = useMemo(() => makeValue(locale, setLocale, platform.t), [locale, setLocale, platform.t]);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = value.dir;
  }, [locale, value.dir]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

function LocalLanguageProvider({ children }) {
  const [locale, setLocaleState] = useState(storedLocale);
  const setLocale = useCallback((next) => {
    if (next === "en" || next === "fa") setLocaleState(next);
  }, []);
  const value = useMemo(() => makeValue(locale, setLocale, null), [locale, setLocale]);

  useEffect(() => {
    persistLocale(locale);
    document.documentElement.lang = locale;
    document.documentElement.dir = value.dir;
  }, [locale, value.dir]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

/**
 * Prefer Joorchin's installed i18n provider when the destination app enables
 * it. Standalone previews (and apps still being provisioned) use the same
 * catalogues and persistent locale through a small fallback adapter.
 */
export function SiteLanguageProvider({ children }) {
  const platform = useContext(I18nContext);
  if (platform && !platform.unavailable && typeof platform.setLocale === "function") {
    return <PlatformLanguageAdapter platform={platform}>{children}</PlatformLanguageAdapter>;
  }
  return <LocalLanguageProvider>{children}</LocalLanguageProvider>;
}

// eslint-disable-next-line react-refresh/only-export-components -- the hook shares the language context with this provider.
export function useSiteLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("useSiteLanguage must be used inside SiteLanguageProvider");
  return context;
}
