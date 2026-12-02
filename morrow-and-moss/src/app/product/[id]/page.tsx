import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProduct, products } from "@/lib/catalog";
import { persianProducts } from "@/lib/catalog-fa";
import { readLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";
import { ProductDetail } from "./product-detail";

export function generateStaticParams() { return products.map(product => ({ id: product.id })); }
export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const locale = await readLocale();
  const product = getProduct(id);
  const localized = product && locale === "fa" ? persianProducts[id] : product;
  return { title: `${localized?.name ?? translate(locale, "notFound")} | ${translate(locale, "brand")}`, description: localized?.description };
}
export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) notFound();
  return <ProductDetail key={product.id} product={product} />;
}
