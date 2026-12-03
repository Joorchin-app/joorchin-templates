import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import {
  DIRECTION,
  HTML_LANG,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  normalizeLocale,
  type Locale,
} from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { createTranslator, type I18nValue } from "@/i18n/translate";

const I18nContext = createContext<I18nValue | null>(null);

export const useI18n = (): I18nValue => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within an <I18nProvider>");
  return ctx;
};

export const useLocale = (): Locale => useI18n().locale;

/** Best-effort Accept-Language match for `fa`, so Iranian visitors land in RTL. */
function negotiate(acceptLanguage: string | null): Locale | null {
  if (!acceptLanguage) return null;
  const tags = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter(Boolean);
  for (const tag of tags) {
    if (tag.startsWith("fa")) return "fa";
    if (tag.startsWith("en")) return "en";
  }
  return null;
}

/** Client-side locale resolution: cookie → Accept-Language → English default. */
function resolveLocale(): Locale {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
    if (m) return normalizeLocale(decodeURIComponent(m[1]));
  } catch {
    /* ignore */
  }
  try {
    const negotiated = negotiate(navigator.language);
    if (negotiated) return negotiated;
  } catch {
    /* ignore */
  }
  return normalizeLocale(undefined);
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(() =>
    typeof window === "undefined" ? "en" : resolveLocale(),
  );

  // Keep the document in sync with the active locale.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
    document.documentElement.dir = DIRECTION[locale];
    document.documentElement.dataset.locale = locale;
  }, [locale]);

  const setLocale = useCallback((next: Locale) => {
    if (next === locale) return;
    try {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
    } catch {
      /* ignore */
    }
    setLocaleState(next);
  }, [locale]);

  const value = useMemo<I18nValue>(() => {
    const { t, list, items } = createTranslator(dictionaries[locale], dictionaries.en);
    return { locale, dir: DIRECTION[locale], t, list, items, setLocale };
  }, [locale, setLocale]);

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
