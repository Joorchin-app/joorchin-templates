import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { content as en } from "./content.en.js";
import { content as fa } from "./content.fa.js";

/* ------------------------------------------------------------------ */
/* Language system: EN (latin, LTR) / FA (Persian, RTL)                */
/* ------------------------------------------------------------------ */

const DICTS = { en, fa };
const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";
const STORAGE_KEY = "pulsefit.lang";
const LATIN_FONTS =
  "https://fonts.googleapis.com/css2?family=Anton&family=Barlow+Condensed:ital,wght@0,500;0,600;0,700;0,800;1,600;1,700&family=Barlow:wght@400;500;600;700&display=swap";

/** Joorchin serves index.html with lang="fa"; browsers decide the rest. The visitor's choice wins. */
export function detectLanguage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === "en" || saved === "fa") return saved;
  } catch {
    /* storage unavailable */
  }
  const html = typeof document !== "undefined" ? document.documentElement.lang || "" : "";
  if (html.toLowerCase().startsWith("fa")) return "fa";
  if (typeof navigator !== "undefined" && /^fa\b/i.test(navigator.language || "")) return "fa";
  return "en";
}

let latinFontsRequested = false;
function ensureLatinFonts() {
  if (latinFontsRequested || typeof document === "undefined") return;
  latinFontsRequested = true;
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = LATIN_FONTS;
  document.head.appendChild(link);
}

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(detectLanguage);
  const t = DICTS[lang] || en;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = t.dir;
    document.title = t.meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* ignore */
    }
    if (lang === "en") ensureLatinFonts();
  }, [lang, t]);

  const setLang = useCallback((l) => {
    if (DICTS[l]) setLangState(l);
  }, []);
  const toggle = useCallback(() => setLangState((l) => (l === "en" ? "fa" : "en")), []);

  const value = useMemo(() => ({ lang, t, dir: t.dir, isFa: lang === "fa", setLang, toggle }), [lang, t, setLang, toggle]);
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside <LanguageProvider>");
  return ctx;
}

/* ------------------------------------------------------------------ */
/* Formatting helpers                                                   */
/* ------------------------------------------------------------------ */

export function localizeDigits(value, lang) {
  return String(value).replace(/\d/g, (d) => (lang === "fa" ? FA_DIGITS[Number(d)] : d));
}

/** Replace `{key}` placeholders. */
export function fmt(template, vars = {}) {
  return String(template).replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? String(vars[k]) : `{${k}}`));
}

export function makeFormatters(lang) {
  const fa = lang === "fa";
  const n = (v) => localizeDigits(v, lang);
  const money = (v) => (fa ? `${n(v)} دلار` : `$${v}`);
  const time = (hhmm) => {
    const [h, m] = hhmm.split(":").map(Number);
    if (fa) return n(`${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}`);
    return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h >= 12 ? "PM" : "AM"}`;
  };
  const timeParts = (hhmm) => {
    const [clock, period = ""] = time(hhmm).split(" ");
    return { time: clock, period };
  };
  const date = (d) => {
    if (fa) {
      try {
        return new Intl.DateTimeFormat("fa-IR-u-ca-persian", { weekday: "long", day: "numeric", month: "long" }).format(d);
      } catch {
        return n(d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }));
      }
    }
    return d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
  };
  const countdown = (ms) => {
    const s = Math.max(0, Math.floor(ms / 1000));
    const parts = [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x) => String(x).padStart(2, "0")).join(":");
    return n(parts);
  };
  const year = () => n(new Date().getFullYear());
  return { fa, n, money, time, timeParts, date, countdown, year };
}
