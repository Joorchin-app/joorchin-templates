"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { usePathname, useRouter } from "next/navigation";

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

type Props = { children: ReactNode; initialLocale: Locale };

export function I18nProvider({ children, initialLocale }: Props) {
  const [locale, setLocaleState] = useState<Locale>(normalizeLocale(initialLocale));
  const router = useRouter();
  const pathname = usePathname();

  // Keep the document in sync even if the server-rendered attribute drifts.
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
    document.documentElement.dir = DIRECTION[locale];
  }, [locale]);

  const setLocale = useCallback(
    (next: Locale) => {
      if (next === locale) return;
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
      setLocaleState(next);
      // Re-render server components (menu copy, persisted-data labels) in the new locale.
      router.refresh();
    },
    [locale, router],
  );

  const value = useMemo<I18nValue>(() => {
    const { t, list, items } = createTranslator(dictionaries[locale], dictionaries.en);
    return { locale, dir: DIRECTION[locale], t, list, items, setLocale };
  }, [locale, setLocale]);

  // `pathname` participates only to keep the memo scope obvious for future locale routing.
  void pathname;

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
