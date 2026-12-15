import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CartDrawer } from "@/components/CartDrawer";
import { CartProvider } from "@/lib/cart";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "لوتکا | تازه از دل خزر — ماهی، گوشت و مرغ تازهٔ لاهیجان",
    template: "%s | لوتکا",
  },
  description:
    "لوتکا: صید شب دریای خزر، مرغ بومی رودسر و گوشت دامداری رودبار، روی یخ و تحویل تا درِ خانه. لاهیجان، هر روز ۶ صبح تا ۲۱ شب.",
  keywords: ["لوتکا", "ماهی تازه", "مرغ بومی", "گوشت", "میگو", "لاهیجان", "دریای خزر"],
  openGraph: {
    title: "لوتکا | تازه از دل خزر",
    description: "صید شب، گوشت روز، تحویل تا درِ خانه.",
    locale: "fa_IR",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#e2fcfb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fa" dir="rtl">
      <body className="grain min-h-screen antialiased">
        <CartProvider>
          {children}
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}
