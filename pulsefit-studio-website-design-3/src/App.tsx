import { useEffect, useState } from "react";
import { I18nProvider } from "@/platform/providers/i18n-provider.jsx";
import { useI18n } from "@/lib/i18n-context.js";
import { readInitialLocale, saveLocale } from "@/lib/locale.js";
import Home from "@/pages/Home.jsx";

/** Remembers the visitor's language choice between visits. */
function LocaleMemory() {
  const { locale } = useI18n();
  useEffect(() => {
    saveLocale(locale);
  }, [locale]);
  return null;
}

export default function App() {
  const [initialLocale] = useState<string>(() => readInitialLocale() || "en");
  return (
    <I18nProvider defaultLocale={initialLocale}>
      <LocaleMemory />
      <Home />
    </I18nProvider>
  );
}
