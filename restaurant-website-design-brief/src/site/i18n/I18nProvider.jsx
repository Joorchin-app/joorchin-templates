import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import {
  DIRECTION,
  HTML_LANG,
  LOCALE_COOKIE,
  LOCALE_COOKIE_MAX_AGE,
  normalizeLocale
} from "@/site/i18n/config";
import { dictionaries } from "@/site/i18n/dictionaries";
import { createTranslator } from "@/site/i18n/translate";
const I18nContext = createContext(null);
const useI18n = () => {
  const ctx = useContext(I18nContext);
  if (!ctx) throw new Error("useI18n must be used within an <I18nProvider>");
  return ctx;
};
const useLocale = () => useI18n().locale;
function negotiate(acceptLanguage) {
  if (!acceptLanguage) return null;
  const tags = acceptLanguage.split(",").map((part) => part.split(";")[0]?.trim().toLowerCase()).filter(Boolean);
  for (const tag of tags) {
    if (tag.startsWith("fa")) return "fa";
    if (tag.startsWith("en")) return "en";
  }
  return null;
}
function resolveLocale() {
  try {
    const m = document.cookie.match(new RegExp(`(?:^|; )${LOCALE_COOKIE}=([^;]*)`));
    if (m) return normalizeLocale(decodeURIComponent(m[1]));
  } catch {
  }
  try {
    const negotiated = negotiate(navigator.language);
    if (negotiated) return negotiated;
  } catch {
  }
  return normalizeLocale(void 0);
}
function I18nProvider({ children }) {
  const [locale, setLocaleState] = useState(
    () => typeof window === "undefined" ? "en" : resolveLocale()
  );
  useEffect(() => {
    document.documentElement.lang = HTML_LANG[locale];
    document.documentElement.dir = DIRECTION[locale];
    document.documentElement.dataset.locale = locale;
  }, [locale]);
  const setLocale = useCallback((next) => {
    if (next === locale) return;
    try {
      document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=${LOCALE_COOKIE_MAX_AGE}; samesite=lax`;
    } catch {
    }
    setLocaleState(next);
  }, [locale]);
  const value = useMemo(() => {
    const { t, list, items } = createTranslator(dictionaries[locale], dictionaries.en);
    return { locale, dir: DIRECTION[locale], t, list, items, setLocale };
  }, [locale, setLocale]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
export {
  I18nProvider,
  useI18n,
  useLocale
};
