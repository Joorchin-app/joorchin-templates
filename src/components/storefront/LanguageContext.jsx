/**
 * tazeh market — storefront language provider component.
 *
 * The storefront is bilingual (EN/FA). The platform i18n plugin is disabled
 * for this app, so the storefront owns its own language state: this provider
 * persists the choice, drives `dir`/`lang` on <html>, and exposes a `L(en, fa)`
 * helper to pick a bilingual string. The context object and hook live in
 * `LanguageContext.js` (no JSX, so it stays a plain module).
 */

import { useCallback, useEffect, useMemo, useState } from "react";
import { LanguageContext } from "./LanguageContext.js";

const STORAGE_KEY = "tazeh-lang";

/** Persist the choice and mirror it onto <html>. */
function applyDocumentLang(lang) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  root.lang = lang === "fa" ? "fa" : "en";
  root.dir = lang === "fa" ? "rtl" : "ltr";
}

export function LanguageProvider({ children, defaultLang = "fa" }) {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return defaultLang;
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return stored === "en" || stored === "fa" ? stored : defaultLang;
  });

  const change = useCallback((next) => {
    setLang(next === "en" ? "en" : "fa");
  }, []);

  const toggle = useCallback(() => {
    setLang((prev) => (prev === "fa" ? "en" : "fa"));
  }, []);

  useEffect(() => {
    applyDocumentLang(lang);
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* storage may be unavailable; the in-memory state still applies */
    }
  }, [lang]);

  // Bilingual picker: L(english, persian) → the copy for the active language.
  const L = useCallback((en, fa) => (lang === "fa" ? fa : en), [lang]);

  const value = useMemo(
    () => ({ lang, setLang: change, toggle, L, dir: lang === "fa" ? "rtl" : "ltr" }),
    [lang, change, toggle, L],
  );

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export default LanguageProvider;
