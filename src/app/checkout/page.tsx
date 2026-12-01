import type { Metadata } from "next";
import { CheckoutContent } from "./checkout-content";
import { readLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await readLocale();
  return { title: `${translate(locale, "checkoutPreview")} | ${translate(locale, "brand")}`, description: translate(locale, "checkoutIntro") };
}
export default function CheckoutPage() { return <CheckoutContent />; }
