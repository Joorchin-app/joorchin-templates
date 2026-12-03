import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";
import {
  categoryKeys,
  optionKeys,
  translate
} from "@/site/lib/translations";
import { persianProducts } from "@/site/lib/catalog-fa";
const LanguageContext = createContext(null);
const languageCookie = "morrow-moss-language";
function LanguageProvider({
  initialLocale,
  children
}) {
  const [locale, setLanguage] = useState(initialLocale ?? "en");
  useEffect(() => {
    if (!initialLocale) {
      try {
        const saved = localStorage.getItem(languageCookie);
        if (saved === "en" || saved === "fa") setLanguage(saved);
      } catch {
      }
    }
  }, [initialLocale]);
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === "fa" ? "rtl" : "ltr";
  }, [locale]);
  const setLocale = useCallback((next) => {
    setLanguage(next);
    document.documentElement.lang = next;
    document.documentElement.dir = next === "fa" ? "rtl" : "ltr";
    document.cookie = `${languageCookie}=${next}; Path=/; Max-Age=31536000; SameSite=Lax`;
    try {
      localStorage.setItem(languageCookie, next);
    } catch {
    }
  }, []);
  const value = useMemo(() => {
    const t = (key, values) => translate(locale, key, values);
    const number = (value2, options) => new Intl.NumberFormat(locale === "fa" ? "fa-IR" : "en-US", options).format(
      value2
    );
    const price = (value2) => locale === "fa" ? `${number(value2, { maximumFractionDigits: 2 })} \u062F\u0644\u0627\u0631` : new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD"
    }).format(value2);
    return {
      locale,
      setLocale,
      t,
      number,
      price,
      categoryName: (category) => categoryKeys[category] ? t(categoryKeys[category]) : category,
      optionName: (option) => optionKeys[option] ? t(optionKeys[option]) : option,
      localizeProduct: (product) => locale === "fa" && persianProducts[product.id] ? { ...product, ...persianProducts[product.id] } : product
    };
  }, [locale, setLocale]);
  return <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>;
}
function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) throw new Error("LanguageProvider is missing");
  return context;
}
function usePageTitle(title) {
  const { t } = useLanguage();
  useEffect(() => {
    document.title = `${title} | ${t("brand")}`;
  }, [title, t]);
}
function LanguageSwitcher() {
  const { locale, setLocale, t } = useLanguage();
  return <div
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
    </div>;
}
export {
  LanguageProvider,
  LanguageSwitcher,
  languageCookie,
  useLanguage,
  usePageTitle
};
