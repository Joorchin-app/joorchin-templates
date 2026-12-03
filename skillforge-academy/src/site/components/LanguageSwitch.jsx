import { cn } from "@/site/utils/cn";
import { LOCALES, LOCALE_STORAGE_KEY, useT } from "@/site/lib/i18n";
const NATIVE = { en: "English", fa: "\u0641\u0627\u0631\u0633\u06CC" };
const SHORT = { en: "EN", fa: "\u0641\u0627" };
function LanguageSwitch({ className }) {
  const { locale, setLocale, t } = useT();
  const choose = (next) => {
    if (next === locale) return;
    setLocale(next);
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, next);
    } catch {
    }
  };
  return <div role="group" aria-label={t("lang.label")} className={cn("inline-flex h-11 shrink-0 items-center gap-0.5 rounded-full border-2 border-ink-200 bg-white p-1", className)}>
      {LOCALES.map((code) => {
    const active = code === locale;
    return <button
      key={code}
      type="button"
      lang={code}
      onClick={() => choose(code)}
      aria-pressed={active}
      title={NATIVE[code]}
      className={cn(
        "h-full min-w-[2.75rem] cursor-pointer rounded-full px-2.5 text-sm font-extrabold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400",
        active ? "bg-brand-500 text-ink-900" : "text-ink-500 hover:text-brand-700"
      )}
    >
            <span dir="auto">{SHORT[code]}</span>
          </button>;
  })}
    </div>;
}
export {
  LanguageSwitch
};
