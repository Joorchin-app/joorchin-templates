/**
 * tazeh market — storefront language context identity + hook.
 *
 * The storefront is bilingual (EN/FA). The platform i18n plugin is disabled
 * for this app, so the storefront owns its own language state. This file holds
 * the context object and the `useLanguage` hook (no JSX, so it is a plain
 * module). The provider component lives in `LanguageProvider.jsx`.
 */

import { createContext, useContext } from "react";

export const LanguageContext = createContext(null);

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLanguage must be used within a <LanguageProvider>");
  }
  return ctx;
}
