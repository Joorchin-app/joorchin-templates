import type { Metadata } from "next";
import { ShopContent } from "./shop-content";
import { readLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";

export async function generateMetadata(): Promise<Metadata> {
  const locale = await readLocale();
  return { title: `${translate(locale, "shopAll")} | ${translate(locale, "brand")}`, description: translate(locale, "shopIntro") };
}
export default async function ShopPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const params = await searchParams;
  return <ShopContent initialCategory={params.category ?? "All"} />;
}
