import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { InfoContent } from "@/components/info-content";
import { infoPages } from "@/lib/info-pages";
import { readLocale } from "@/lib/server-locale";
import { translate } from "@/lib/translations";

export function generateStaticParams() { return Object.keys(infoPages).map(info => ({ info })); }
export async function generateMetadata({ params }: { params: Promise<{ info: string }> }): Promise<Metadata> {
  const { info } = await params;
  const locale = await readLocale();
  const page = infoPages[info];
  return { title: `${translate(locale, page?.title ?? "notFound")} | ${translate(locale, "brand")}`, description: page ? translate(locale, page.intro) : undefined };
}
export default async function InfoPage({ params }: { params: Promise<{ info: string }> }) {
  const { info } = await params;
  if (!infoPages[info]) notFound();
  return <InfoContent info={info} />;
}
