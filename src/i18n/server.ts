import { cookies, headers } from "next/headers";

import { DEFAULT_LOCALE, DIRECTION, LOCALE_COOKIE, normalizeLocale, type Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { createTranslator, type Translator } from "@/i18n/translate";

/** Best-effort Accept-Language match for `fa`, so Iranian visitors land in RTL. */
const negotiate = (acceptLanguage: string | null): Locale | null => {
  if (!acceptLanguage) return null;
  const tags = acceptLanguage
    .split(",")
    .map((part) => part.split(";")[0]?.trim().toLowerCase())
    .filter(Boolean);
  for (const tag of tags) {
    if (tag.startsWith("fa")) return "fa";
    if (tag.startsWith("en")) return "en";
  }
  return null;
};

/**
 * Cookie (explicit choice) → Accept-Language → English default.
 * Mirrors the J-T provider's precedence, with negotiation added.
 */
export async function getLocale(): Promise<Locale> {
  try {
    const store = await cookies();
    const saved = store.get(LOCALE_COOKIE)?.value;
    if (saved) return normalizeLocale(saved);
  } catch {
    /* cookies unavailable (static rendering) — fall through */
  }

  try {
    const headerStore = await headers();
    const negotiated = negotiate(headerStore.get("accept-language"));
    if (negotiated) return negotiated;
  } catch {
    /* no request scope */
  }

  return DEFAULT_LOCALE;
}

export type ServerI18n = {
  locale: Locale;
  dir: "ltr" | "rtl";
  t: Translator["t"];
  list: Translator["list"];
  items: Translator["items"];
};

export async function getI18n(): Promise<ServerI18n> {
  const locale = await getLocale();
  const { t, list, items } = createTranslator(dictionaries[locale], dictionaries.en);
  return { locale, dir: DIRECTION[locale], t, list, items };
}

/** Server-side translator for a known locale (used by API routes). */
export const translatorFor = (locale: Locale): Translator => createTranslator(dictionaries[locale], dictionaries.en);
