import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import config from "./config.json";
import { text } from "./shared";

const LANG_KEY = `${config.slug}:language`;

export function useLanguage() {
  const [lang, setLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_KEY) === "fa" ? "fa" : "en";
    } catch {
      return "en";
    }
  });
  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
    document.documentElement.classList.toggle("is-fa", lang === "fa");
    document.title = `${text(config.brand, lang)} — ${text(config.tagline, lang)}`;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      /* storage is optional */
    }
  }, [lang]);
  return [lang, setLang];
}

export const BagContext = createContext(null);
const BAG_KEY = `${config.slug}:bag`;

export function useBag() {
  const ctx = useContext(BagContext);
  if (!ctx) throw new Error("useBag must be used inside <Chrome>");
  return ctx;
}

function readBag(validateBag) {
  try {
    return validateBag(JSON.parse(localStorage.getItem(BAG_KEY) || "[]"));
  } catch {
    return [];
  }
}

/**
 * Demo bag: browser-local only, always validated against the current catalog so
 * stale or tampered rows never render or price. It is never an order.
 */
export function useDemoBag(validateBag) {
  const [rows, setRows] = useState(() => readBag(validateBag));
  const persist = useCallback((next) => {
    setRows(next);
    try {
      localStorage.setItem(BAG_KEY, JSON.stringify(next));
    } catch {
      /* browser-only bag is optional */
    }
  }, []);
  const add = useCallback(
    (id, option = 0, qty = 1) => {
      const index = rows.findIndex((r) => r.id === id && r.option === option);
      persist(
        index >= 0
          ? rows.map((r, i) =>
              i === index ? { ...r, qty: Math.min(20, r.qty + qty) } : r,
            )
          : [...rows, { id, option, qty }],
      );
    },
    [rows, persist],
  );
  const setQty = useCallback(
    (id, option, qty) => {
      persist(
        qty <= 0
          ? rows.filter((r) => !(r.id === id && r.option === option))
          : rows.map((r) =>
              r.id === id && r.option === option
                ? { ...r, qty: Math.min(20, qty) }
                : r,
            ),
      );
    },
    [rows, persist],
  );
  const clear = useCallback(() => persist([]), [persist]);
  return { rows, add, setQty, clear };
}

