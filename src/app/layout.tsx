import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  title: "tazeh — Fresh food. A fresh kind of market.",
  description: "Beautifully fresh fish, chicken, and responsibly sourced meat, delivered chilled to your door in Dubai. Shop in English or فارسی. Freshness you can trust.",
  icons: { icon: "/favicon.svg" },
  openGraph: { title: "tazeh — Freshness you can taste", description: "Your everyday fresh market. Fish, chicken, and meat, delivered with care.", images: ["/images/fresh-selection.jpg"], locale: "en_AE", alternateLocale: ["fa_IR"], type: "website" },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preload" href="/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/fraunces-variable.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
