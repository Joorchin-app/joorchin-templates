import type { Metadata, Viewport } from "next";
import { Lalezar, Vazirmatn } from "next/font/google";
import "./globals.css";
import { asset } from "@/lib/joorchin";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import PwaRegister from "@/components/PwaRegister";
import SetupNotice from "@/components/SetupNotice";
import { CartProvider } from "@/components/CartProvider";

const display = Lalezar({
  weight: "400",
  subsets: ["arabic", "latin"],
  variable: "--font-lalezar",
  display: "swap",
});

const body = Vazirmatn({
  subsets: ["arabic", "latin"],
  variable: "--font-vazirmatn",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "لوتکا | مرغ، گوشت و ماهی تازه در لاهیجان",
    template: "%s | لوتکا",
  },
  description:
    "پیشخوان آنلاین لوتکا: مرغ بومی، گوشت قرمز، ماهی صید روز دریای خزر، میگو و ماهی شور گیلان — با زنجیرهٔ سرد، پیک اختصاصی و تحویل در لاهیجان و حومه.",
  manifest: asset("manifest.json"),
  applicationName: "لوتکا",
  keywords: [
    "خرید گوشت لاهیجان",
    "ماهی تازه خزر",
    "مرغ بومی",
    "میگو",
    "فروشگاه آنلاین گوشت",
  ],
  icons: { icon: asset("images/icon.png"), apple: asset("images/icon.png") },
  appleWebApp: { capable: true, statusBarStyle: "default", title: "لوتکا" },
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "لوتکا",
    title: "لوتکا | تازه از دل خزر تا سفرهٔ شما",
    description:
      "مرغ، گوشت، ماهی و میگوی تازه با زنجیرهٔ سرد — تحویل در لاهیجان و حومه.",
    images: [{ url: asset("images/hero-catch.jpg"), width: 1536, height: 1024 }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0f3b33",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${display.variable} ${body.variable}`}>
      <body className="min-h-screen bg-kraft text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:right-3 focus:top-3 focus:z-50 focus:bg-pine focus:px-4 focus:py-2 focus:text-kraft"
        >
          رفتن به محتوای اصلی
        </a>
        <CartProvider>
          <Header />
          <SetupNotice />
          <main id="main">{children}</main>
          <Footer />
          <PwaRegister />
        </CartProvider>
      </body>
    </html>
  );
}
