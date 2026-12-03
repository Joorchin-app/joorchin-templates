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
  categoryKeys,
  optionKeys,
  translate,
  type Locale,
  type MessageKey,
} from "@/lib/translations";
import { persianProducts } from "@/lib/catalog-fa";
import type { Product } from "@/lib/catalog";

type LanguageContextValue = {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: MessageKey, values?: Record<string, string | number>) => string;
  number: (value: number, options?: Intl.NumberFormatOptions) => string;
  price: (value: number) => string;
  categoryName: (value: string) => string;
  optionName: (value: string) => string;
  localizeProduct: (product: Product) => Product;
};
const LanguageContext = createContext<LanguageContextValue | null>(null);
export const languageCookie = "morrow-moss-language";

export function LanguageProvider({
  initialLocale,
  children,
}: {
  initialLocale?: Locale;
  children: ReactNode;
}) {
  const [locale, setLanguage] = useState<Locale>(initialLocale ?? "en");
  useEffect(() => {
    if (!initialLocale) {
      try {
        const saved = localStorage.getItem(languageCookie);
        if (saved === "en" || saved === "fa") setLanguage(saved);
      } catch {
        /* Browser storage is optional. */
      }
    }
  }, [initialLocale]);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);
  const setLocale = useCallback((next: Locale) => {
    setLanguage(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
    document.cookie = `${languageCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem(languageCookie, next);
    } catch {
      /* The cookie still remembers the preference. */
    }
  }, []);
  const value = useMemo<LanguageContextValue>(() => {
    const t = (key: MessageKey, values?: Record<string, string | number>) =>
      translate(locale, key, values);
    const number = (value: number, options?: Intl.NumberFormatOptions) =>
      new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", options).format(
        value,
      );
    const price = (value: number) =>
      locale === "fa"
        ? `${number(value, { maximumFractionDigits: 2 })} دلار`
        : new Intl.NumberFormat("en-US", {
            style: "currency",
            currency: "USD",
          }).format(value);
    return {
      locale,
      setLocale,
      t,
      number,
      price,
      categoryName: (category) =>
        categoryKeys[category] ? t(categoryKeys[category]) : category,
      optionName: (option) =>
        optionKeys[option] ? t(optionKeys[option]) : option,
      localizeProduct: (product) =>
        locale === "fa" && persianProducts[product.id]
          ? { ...product, ...persianProducts[product.id] }
          : product,
    };
  }, [locale, setLocale]);
  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is missing");
  return context;
}

export function usePageTitle(title: string) {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = `${title} | ${t("brand")}`;
  }, [title, t]);
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  return (
    <div
      className="language-switcher"
      role="group"
      aria-label={t("changeLanguage")}
      dir="ltr"
    >
      <button
        type="button"
        lang="en"
        aria-label="Switch to English"
        aria-pressed={locale === "en"}
        className={locale === "en" ? "selected" : ""}
        onClick={() => setLocale("en")}
      >
        EN
      </button>
      <span aria-hidden="true" />
      <button
        type="button"
        lang="fa"
        aria-label="تغییر زبان به فارسی"
        aria-pressed={locale === "fa"}
        className={locale === "fa" ? "selected" : ""}
        onClick={() => setLocale("fa")}
      >
        فارسی
      </button>
    </div>
  );
}
