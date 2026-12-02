import type { Metadata } from "next";
import type { ReactNode } from "react";
import "@fontsource/vazirmatn/400.css";
import "@fontsource/vazirmatn/500.css";
import "@fontsource/vazirmatn/600.css";
import "@fontsource/vazirmatn/700.css";
import "@fontsource/vazirmatn/800.css";
import "./globals.css";
import { CartProvider } from "@/components/cart-provider";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";

export const metadata: Metadata = {
  title: {
    default: "گروه قطعات آپکس‌فورج — ۱۴۲٬۰۰۰ قطعه موجود در انبار",
    template: "%s · آپکس‌فورج",
  },
  description:
    "آپکس‌فورج یکی از بزرگ‌ترین پخش‌کنندگان مستقل قطعات خودرو است: ترمز، جلوبندی، موتور، خنک‌کاری، برق و جک‌های ۳ تا ۵۰ تن، با ارسال یک‌روزه از ۳۸ شعبه.",
  keywords: [
    "قطعات خودرو",
    "لوازم یدکی",
    "دیسک ترمز",
    "کویل اور",
    "قطعات اصل",
    "جک هیدرولیک",
    "جک تعمیرگاهی",
  ],
  openGraph: {
    title: "گروه قطعات آپکس‌فورج",
    description: "۱۴۲٬۰۰۰ قطعه موجود در انبار. تطبیق تأییدشده. ارسال یک‌روزه.",
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="bg-ink text-zinc-100 antialiased">
        <CartProvider>
          <SiteHeader />
          <main className="min-h-[70vh]">{children}</main>
          <SiteFooter />
        </CartProvider>
      </body>
    </html>
  );
}
