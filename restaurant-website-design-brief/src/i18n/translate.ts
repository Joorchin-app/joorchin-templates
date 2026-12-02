import type { Locale } from "@/i18n/config";

export type Dictionary = Record<string, unknown>;
export type TranslateParams = Record<string, string | number>;

const warn = (key: string) => {
  if (process.env.NODE_ENV !== "production") {
    console.warn(`[i18n] missing translation key: ${key}`);
  }
};

/**
 * Resolve a dot path against a nested dictionary.
 * Numeric segments address arrays, e.g. `welcome.pillars.0.title`.
 */
export const resolvePath = (source: unknown, path: string): unknown => {
  let current: unknown = source;
  for (const segment of path.split(".")) {
    if (current == null) return undefined;
    if (Array.isArray(current)) {
      const index = Number(segment);
      if (!Number.isInteger(index)) return undefined;
      current = current[index];
      continue;
    }
    if (typeof current !== "object") return undefined;
    current = (current as Record<string, unknown>)[segment];
  }
  return current;
};

const interpolate = (template: string, params?: TranslateParams) => {
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, token: string) =>
    Object.prototype.hasOwnProperty.call(params, token) ? String(params[token]) : match,
  );
};

/** Strings array with graceful English fallback, as J-T does for fa.json gaps. */
export const resolveList = (dict: Dictionary, fallback: Dictionary, path: string, params?: TranslateParams): string[] => {
  const value = resolvePath(dict, path) ?? resolvePath(fallback, path);
  if (!Array.isArray(value)) return [];
  return value.map((entry) => interpolate(String(entry), params));
};

export function createTranslator(dict: Dictionary, fallback: Dictionary = dict) {
  const t = (key: string, params?: TranslateParams): string => {
    const value = resolvePath(dict, key) ?? resolvePath(fallback, key);
    if (typeof value !== "string") {
      warn(key);
      return key;
    }
    return interpolate(value, params);
  };

  const list = (key: string): string[] => resolveList(dict, fallback, key);

  /** Typed access to arrays of objects (FAQs, facts, timeline entries). */
  const items = <T>(key: string): T[] => {
    const value = resolvePath(dict, key) ?? resolvePath(fallback, key);
    return Array.isArray(value) ? (value as T[]) : [];
  };

  return { t, list, items };
}

export type Translator = ReturnType<typeof createTranslator>;

export type I18nValue = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Translator["t"];
  list: Translator["list"];
  items: Translator["items"];
  setLocale: (locale: Locale) => void;
};
