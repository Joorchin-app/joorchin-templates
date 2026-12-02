/* eslint-disable react-refresh/only-export-components -- provider + useLang
   hook belong together; the catalogue and hook are one language module. */
/**
 * Portfolio language layer (EN / FA).
 *
 * Self-contained on purpose: the platform i18n plugin is activated by the
 * database snapshot in `src/config/plugins.js` (do not hand-edit), so this
 * provider works standalone AND defers to the platform locale when that plugin
 * is live — one source of truth either way. Locale flips <html lang>/dir via
 * layout effect (before paint, no RTL flash).
 */
import { createContext, useContext, useLayoutEffect, useState } from "react";
import { I18nContext } from "@/lib/i18n-context";
import { copy } from "./copy";

const LangContext = createContext(null);
const STORAGE_KEY = "mt-lang";

function detectLocale() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "fa") return stored;
  } catch {
    /* private mode etc. */
  }
  const nav = (typeof navigator !== "undefined" && navigator.language) || "en";
  return nav.toLowerCase().startsWith("fa") ? "fa" : "en";
}

function lookup(dict, key) {
  let node = dict;
  for (const part of String(key).split(".")) {
    node = node?.[part];
    if (node === undefined) break;
  }
  return node;
}

export function LangProvider({ children }) {
  const platform = useContext(I18nContext); // null while the platform plugin is off
  const platformLive = Boolean(platform && !platform.unavailable);
  const [own, setOwn] = useState(detectLocale);
  const locale = platformLive ? platform.locale : own;

  function setLocale(next) {
    if (next !== "en" && next !== "fa") return;
    setOwn(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* ignore */
    }
    if (platformLive) {
      try {
        platform.setLocale(next);
      } catch {
        /* platform switched underneath us — own state still applies */
      }
    }
  }

  useLayoutEffect(() => {
    const root = document.documentElement;
    root.lang = locale;
    root.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);

  const dict = copy[locale] || copy.en;
  const t = (key) => {
    const found = lookup(dict, key);
    if (found !== undefined) return found;
    return lookup(copy.en, key) ?? key;
  };

  const value = {
    locale,
    dir: locale === "fa" ? "rtl" : "ltr",
    setLocale,
    t,
    d: dict,
  };

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error("useLang must be used within <LangProvider>");
  return ctx;
}
