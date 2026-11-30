import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bodoni_Moda, Archivo } from "next/font/google";
import SiteHeader from "@/components/chrome/SiteHeader";
import SiteFooter from "@/components/chrome/SiteFooter";
import "./globals.css";

const bodoni = Bodoni_Moda({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-bodoni",
  display: "swap",
});

const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-archivo",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://j-t.example.com"),
  title: {
    default: "J-T — Atelier for men & women",
    template: "%s · J-T",
  },
  description:
    "Double-face wool overcoats, bias-cut silk and knitwear made in small runs. Free shipping over $250, 30-day free returns.",
  openGraph: {
    title: "J-T — Atelier for men & women",
    description:
      "Double-face wool overcoats, bias-cut silk and knitwear made in small runs. Free shipping over $250.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${bodoni.variable} ${archivo.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
