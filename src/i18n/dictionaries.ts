import en from "@/locales/en.json";
import fa from "@/locales/fa.json";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/translate";

/**
 * Catalogues follow the J-T starter layout (`src/locales/<locale>.json`).
 * `fa` is typed against `en`, so a missing key fails the type check.
 */
const faCatalogue: typeof en = fa;

export const dictionaries: Record<Locale, Dictionary> = {
  en: en as Dictionary,
  fa: faCatalogue as Dictionary,
};

export const english = en as Dictionary;
