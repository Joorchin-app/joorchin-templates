import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import en from "@/locales/en.json";
import fa from "@/locales/fa.json";

/**
 * Self-contained bilingual (EN / FA) context for the salon site.
 * English is the default; Persian switches the document to RTL.
 * The choice is persisted so it survives page navigation and reloads.
 */
const DICTS = { en, fa };
const STORAGE_KEY = "aurora.lang";
const DEFAULT_LANG = "en";

function readInitialLang() {
  if (typeof window === "undefined") return DEFAULT_LANG;
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("lang");
    if (fromUrl === "en" || fromUrl === "fa") return fromUrl;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fa") return saved;
  } catch {
    /* storage unavailable */
  }
  return DEFAULT_LANG;
}

function lookup(dict, key) {
  return key.split(".").reduce((node, part) => (node == null ? undefined : node[part]), dict);
}

function applyDocument(lang) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = lang;
  root.dir = lang === "fa" ? "rtl" : "ltr";
  const title = lookup(DICTS[lang], "meta.title");
  if (typeof title === "string") document.title = title;
}

const I18nContext = createContext(null);

export function SalonI18nProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);

  useEffect(() => {
    applyDocument(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
  }, [lang]);

  const setLang = useCallback((next) => setLangState(next === "fa" ? "fa" : "en"), []);
  const toggle = useCallback(() => setLangState((cur) => (cur === "fa" ? "en" : "fa")), []);

  const t = useCallback(
    (key, fallback) => {
      const value = lookup(DICTS[lang], key);
      if (value !== undefined) return value;
      const english = lookup(DICTS.en, key);
      return english !== undefined ? english : fallback ?? key;
    },
    [lang],
  );

  const value = useMemo(
    () => ({ lang, dir: lang === "fa" ? "rtl" : "ltr", isRtl: lang === "fa", setLang, toggle, t }),
    [lang, setLang, toggle, t],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useSalonI18n() {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useSalonI18n must be used inside <SalonI18nProvider>");
  return ctx;
}
