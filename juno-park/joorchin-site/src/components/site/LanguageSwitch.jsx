import { useSite, LOCALES } from "./locale";
import { cn } from "@/lib/utils";

/** EN | فا segmented control. */
export function LanguageSwitch({ className }) {
  const { locale, setLocale, c } = useSite();
  return (
    <div
      role="group"
      aria-label={c.nav.language}
      className={cn("inline-flex items-center rounded-full border border-line bg-paper-raised p-1", className)}
    >
      {LOCALES.map((item) => {
        const active = locale === item.code;
        return (
          <button
            key={item.code}
            type="button"
            lang={item.code}
            aria-pressed={active}
            onClick={() => setLocale(item.code)}
            className={cn(
              "inline-flex h-8 min-w-10 items-center justify-center rounded-full px-3 text-sm font-medium transition-colors duration-200",
              item.code === "fa" && "font-vazirmatn",
              active ? "bg-ink text-paper" : "text-ink-soft hover:text-ink"
            )}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}
