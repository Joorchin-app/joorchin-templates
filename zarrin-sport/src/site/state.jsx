// Shared client state: language, sample bag and demo/live mode.
// Each is a lazy module-level store read through `useSyncExternalStore`, so the
// chrome and every page agree on one value without a provider — and server
// renders (route smoke tests) get deterministic defaults instead of crashes.
import {
  createContext,
  useCallback,
  useEffect,
  useSyncExternalStore,
} from "react";
import config from "./config.json";
import { APP_ID } from "@/api/joorchin";
import { bagCount, validateBag as defaultValidate } from "./shared.js";

const canDOM = () => typeof window !== "undefined";
const canDoc = () => typeof document !== "undefined";

function readLang() {
  if (!canDOM()) return "fa";
  try {
    return window.localStorage.getItem("lang") === "en" ? "en" : "fa";
  } catch {
    return "fa";
  }
}
function readMode() {
  if (!canDOM()) return APP_ID ? "live" : "demo";
  try {
    return (
      window.localStorage.getItem(`${config.slug}:mode`) ||
      (APP_ID ? "live" : "demo")
    );
  } catch {
    return "demo";
  }
}
function readBag() {
  if (!canDOM()) return [];
  try {
    return defaultValidate(
      JSON.parse(window.localStorage.getItem(`${config.slug}:bag`) || "[]"),
      config.products,
    );
  } catch {
    return [];
  }
}
function writeBag(rows) {
  if (!canDOM()) return;
  try {
    window.localStorage.setItem(`${config.slug}:bag`, JSON.stringify(rows));
  } catch {
    /* private mode — the bag simply stays in memory */
  }
}
function paintDocument(lang) {
  if (!canDoc()) return;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "fa" ? "rtl" : "ltr";
  document.title = config.title[lang];
}

/* ---------------------------------------------------------------- language */

let lang = null;
const langListeners = new Set();
const getLang = () => (lang ??= readLang());
const subscribeLang = (listener) => {
  langListeners.add(listener);
  return () => langListeners.delete(listener);
};

export function useLanguage() {
  const value = useSyncExternalStore(subscribeLang, getLang, getLang);
  useEffect(() => paintDocument(value), [value]);
  const setLang = useCallback((next) => {
    lang = next === "en" ? "en" : "fa";
    try {
      window.localStorage.setItem("lang", lang);
    } catch {
      /* ignore */
    }
    paintDocument(lang);
    langListeners.forEach((listener) => listener());
  }, []);
  return [value, setLang];
}

/* -------------------------------------------------------------- sample bag */

let bag = null;
const bagListeners = new Set();
const getBag = () => (bag ??= readBag());
const subscribeBag = (listener) => {
  bagListeners.add(listener);
  return () => bagListeners.delete(listener);
};
const commitBag = (rows) => {
  bag = rows;
  writeBag(rows);
  bagListeners.forEach((listener) => listener());
};

export function useBag(validate = defaultValidate) {
  const rows = useSyncExternalStore(subscribeBag, getBag, getBag);
  return {
    rows,
    items: rows,
    count: bagCount(rows),
    add: useCallback(
      (id, option, qty) => {
        const current = getBag();
        const at = current.findIndex(
          (row) => row.id === id && row.option === option,
        );
        const next = [...current];
        if (at >= 0) next[at] = { ...next[at], qty: next[at].qty + qty };
        else next.push({ id, option, qty });
        commitBag(validate(next, config.products));
      },
      [validate],
    ),
    remove: useCallback((id, option) => {
      commitBag(
        getBag().filter((row) => !(row.id === id && row.option === option)),
      );
    }, []),
    setQty: useCallback(
      (id, option, qty) => {
        commitBag(
          validate(
            getBag().map((row) =>
              row.id === id && row.option === option ? { ...row, qty } : row,
            ),
            config.products,
          ),
        );
      },
      [validate],
    ),
    clear: useCallback(() => commitBag([]), []),
  };
}

// Historical name kept for the chrome's `<BagContext.Provider>` wrapper: the
// bag is a module store now, so the context is decorative but harmless.
export const useDemoBag = useBag;
export const BagContext = createContext(null);

/* ------------------------------------------------- demo / live mode switch */

let mode = null;
const modeListeners = new Set();
const getMode = () => (mode ??= readMode());
const subscribeMode = (listener) => {
  modeListeners.add(listener);
  return () => modeListeners.delete(listener);
};

export function useShopMode() {
  const value = useSyncExternalStore(subscribeMode, getMode, getMode);
  const setMode = useCallback((next) => {
    mode = next === "live" ? "live" : "demo";
    try {
      window.localStorage.setItem(`${config.slug}:mode`, mode);
    } catch {
      /* ignore */
    }
    modeListeners.forEach((listener) => listener());
  }, []);
  return [value, setMode];
}
