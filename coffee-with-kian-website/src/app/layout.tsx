import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Vazirmatn, Noto_Nastaliq_Urdu, Bodoni_Moda, IBM_Plex_Mono } from "next/font/google";
import { CartProvider } from "@/components/cart";
import "./globals.css";

const vazir = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazir",
  display: "swap",
});

const nastaliq = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  weight: "400",
  variable: "--font-nastaliq",
  display: "swap",
});

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-plex",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://coffeewithkian.com"),
  title: "قهوه با کیان — دانه قهوه، دستگاه اسپرسو و راه‌اندازی کافه",
  description:
    "دانه قهوه تخصصی برشته‌شده در هفته، دستگاه‌های اسپرسوی حرفه‌ای و خدمات کامل راه‌اندازی کافه؛ از اولین طرح تا اولین سرو.",
  keywords: [
    "خرید قهوه",
    "دانه قهوه",
    "دستگاه اسپرسو",
    "راه‌اندازی کافه",
    "طراحی کافه",
    "آموزش باریستا",
    "برشته‌کاری",
  ],
  openGraph: {
    title: "قهوه با کیان",
    description: "دانه، دستگاه و کافه — از اولین طرح تا اولین سرو.",
    type: "website",
    locale: "fa_IR",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${vazir.variable} ${nastaliq.variable} ${bodoni.variable} ${mono.variable}`}
    >
      <body className="grain min-h-screen bg-paper text-ink antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
