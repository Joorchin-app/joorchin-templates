import type { Metadata } from "next";
import type { ReactNode } from "react";
import { StoreProvider } from "@/components/storefront";
import { LanguageProvider } from "@/components/language-provider";
import { readLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";
import "./globals.css";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await readLocale();
  return { title: `${translate(locale, "brand")} | ${translate(locale, "heroEyebrow")}`, description: translate(locale, "footerTagline") };
}

export default async function RootLayout({ children }: { children: ReactNode }) {
  const locale = await readLocale();
  return <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}><body><LanguageProvider initialLocale={locale}><StoreProvider>{children}</StoreProvider></LanguageProvider></body></html>;
}
