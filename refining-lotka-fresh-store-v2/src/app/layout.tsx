import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { CartProvider } from "@/components/site/CartProvider";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "لوتکا · پیشخوان تازه — گوشت، مرغ و ماهی تازه در لاهیجان",
    template: "%s · لوتکا",
  },
  description:
    "پیشخوان آنلاین گوشت، مرغ و ماهی تازه در لاهیجان. هر صبح ساعت شش بار تازه می‌رسد، تمیزکاری رایگان و ارسال با زنجیرهٔ سرد تا درِ خانه.",
  manifest: "/manifest.json",
  openGraph: {
    type: "website",
    locale: "fa_IR",
    siteName: "لوتکا",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="min-h-screen bg-paper text-ink antialiased">
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
