"use client";

import { LOCALE_SHORT, otherLocale, type Locale } from "@/i18n/config";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
  tone?: "light" | "dark";
  className?: string;
  variant?: "pill" | "inline";
};

/**
 * EN ⇄ FA toggle. Persists the choice in the `eo_locale` cookie (the same
 * server-read convention the J-T starter uses for its i18n provider).
 */
export function LanguageSwitcher({ tone = "dark", className = "", variant = "pill" }: Props) {
  const { locale, setLocale, t } = useI18n();
  const next = otherLocale(locale);

  const base =
    variant === "inline"
      ? "flex items-center gap-1 text-[0.78rem] font-bold uppercase tracking-[0.12em]"
      : "flex items-center gap-1 rounded-full border p-1";

  const frame =
    tone === "dark"
      ? "border-cream/25 bg-cream/5 text-cream/70"
      : "border-clay/30 bg-transparent text-clay";

  return (
    <div className={`${base} ${variant === "pill" ? frame : ""} ${className}`} role="group" aria-label={t("nav.language")}>
      {(["fa", "en"] as Locale[]).map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            onClick={() => setLocale(code)}
            aria-pressed={active}
            lang={code}
            className={`rounded-full px-2.5 py-1 text-[0.7rem] font-bold transition-all duration-300 ${
              variant === "inline" ? "px-1 py-0.5" : ""
            } ${
              active
                ? tone === "dark"
                  ? "bg-cream text-espresso shadow-sm"
                  : "bg-espresso text-cream shadow-sm"
                : tone === "dark"
                  ? "text-cream/60 hover:text-cream"
                  : "text-ink/55 hover:text-ink"
            }`}
            title={code === "fa" ? "فارسی" : "English"}
          >
            {LOCALE_SHORT[code]}
          </button>
        );
      })}
      <span className="sr-only">{`${t("nav.language")}: ${next}`}</span>
    </div>
  );
}
