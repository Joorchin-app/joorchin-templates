import { useCallback, useEffect, useMemo, useState } from "react";
import { setJoorchinErrorCopy } from "@/api/joorchin";
import { SiteContext, pickField, pickList } from "./useSite";

const LANG_KEY = "accounting-firm:language";
const THEME_KEY = "joorchin-theme";

const EN_ERROR_COPY = {
  network: "Could not reach the server. Please try again.",
  unavailable: "The service is temporarily unavailable. Please try again shortly.",
  unauthorized: "Please sign in to continue.",
  forbidden: "You do not have permission for this action.",
  notFound: "The requested record was not found.",
  invalid: "Please review the highlighted fields and try again.",
  rateLimited: "Too many requests. Please wait a moment before trying again.",
  generic: "The request could not be completed. Please try again.",
};

function readInitialLang() {
  if (typeof window === "undefined") return "en";
  try {
    return window.localStorage.getItem(LANG_KEY) === "fa" ? "fa" : "en";
  } catch {
    return "en";
  }
}

function readInitialTheme() {
  if (typeof window === "undefined") return "light";
  try {
    const stored = window.localStorage.getItem(THEME_KEY);
    if (stored === "dark" || stored === "light") return stored;
    return window.matchMedia?.("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  } catch {
    return "light";
  }
}

export function I18nProvider({ children }) {
  const [lang, setLangState] = useState(readInitialLang);
  const [theme, setThemeState] = useState(readInitialTheme);

  useEffect(() => {
    const dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    setJoorchinErrorCopy(lang === "en" ? EN_ERROR_COPY : {});
    try {
      window.localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* optional preference storage */
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    try {
      window.localStorage.setItem(THEME_KEY, theme);
    } catch {
      /* optional preference storage */
    }
  }, [theme]);

  const setLang = useCallback((next) => {
    setLangState(next === "fa" ? "fa" : "en");
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "fa" ? "en" : "fa"));
  }, []);

  const setTheme = useCallback((next) => {
    setThemeState(next === "dark" ? "dark" : "light");
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === "dark" ? "light" : "dark"));
  }, []);

  const value = useMemo(() => {
    const loc = lang === "fa" ? "fa-IR" : "en-US";
    return {
      lang,
      isRtl: lang === "fa",
      theme,
      setLang,
      toggleLang,
      setTheme,
      toggleTheme,
      pick: (row, base) => pickField(row, base, lang),
      pickList: (row, base) => pickList(row, base, lang),
      formatNumber: (n) => {
        const num = Number(n);
        if (!Number.isFinite(num)) return String(n ?? "");
        return new Intl.NumberFormat(loc).format(num);
      },
      formatMoney: (n) => {
        const num = Number(n);
        if (!Number.isFinite(num)) return "";
        return new Intl.NumberFormat(loc, {
          style: "currency",
          currency: "USD",
          maximumFractionDigits: 0,
        }).format(num);
      },
      formatDate: (iso) => {
        if (!iso) return "";
        const normalized = /^\d{4}-\d{2}-\d{2}$/.test(String(iso))
          ? `${iso}T12:00:00`
          : String(iso);
        const date = new Date(normalized);
        if (Number.isNaN(date.getTime())) return String(iso);
        return new Intl.DateTimeFormat(loc, {
          year: "numeric",
          month: "short",
          day: "numeric",
        }).format(date);
      },
    };
  }, [lang, theme, setLang, toggleLang, setTheme, toggleTheme]);

  return <SiteContext.Provider value={value}>{children}</SiteContext.Provider>;
}

export default I18nProvider;
