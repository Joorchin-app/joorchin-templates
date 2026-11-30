import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Camera } from "lucide-react";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";
import { asset } from "@/lib/joorchin";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "گالری",
  description: "تصاویر واقعی پیشخوان لوتکا، بسته‌بندی، زنجیرهٔ سرد و سفارش‌های تحویل‌شده.",
};

const SHOTS: { src: string; cap: string; sub: string; tall?: boolean }[] = [
  {
    src: asset("images/hero-catch.jpg"),
    cap: "صید امروز روی یخ",
    sub: "ساعت ۶ صبح، بندرانزلی",
    tall: true,
  },
  { src: asset("images/gallery-shop.jpg"), cap: "پیشخوان طاهرخانی", sub: "بازسازی ۱۴۰۴" },
  { src: asset("images/cat-meat.jpg"), cap: "تختهٔ گوشت", sub: "چربی‌گیری جلوی مشتری" },
  { src: asset("images/gallery-courier.jpg"), cap: "پیک اختصاصی", sub: "بام لاهیجان، ساعت ۷ صبح" },
  { src: asset("images/cat-shrimp.jpg"), cap: "میگوی درشت", sub: "پاک‌شده و آماده" },
  { src: asset("images/gallery-kitchen.jpg"), cap: "سفارش رستوران‌ها", sub: "آماده‌سازی پیش از ظهر" },
  { src: asset("images/cat-chicken.jpg"), cap: "مرغ بومی رودسر", sub: "همان روز قطع شده" },
  { src: asset("images/cat-salted.jpg"), cap: "شور و دودی سنتی", sub: "ساحل چابکسر" },
  { src: asset("images/cat-fish.jpg"), cap: "ماهی سفید خزری", sub: "چشم روشن، پولک سالم" },
];

export default function GalleryPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12">
      <PageHero
        tone="sea"
        eyebrow={<>{new Date().toLocaleDateString("fa-IR")} · گالری واقعی</>}
        title={
          <>
            گالری <span className="outline-kraft">لوتکا</span>
          </>
        }
        lead="هیچ عکس استوکی اینجا نیست؛ همه تصاویر از پیشخوان، انبار سرد و مسیر ارسال خودمان است."
      >
        <Link href="/products" className="btn btn-fire">
          خرید از همین امروز
          <ArrowLeft size={16} />
        </Link>
      </PageHero>

      <div className="h-6" />

      <div className="columns-1 gap-4 sm:columns-2 lg:columns-3">
        {SHOTS.map((s, i) => (
          <Reveal key={s.src + i} delay={(i % 3) * 0.06} className="mb-4 break-inside-avoid">
            <figure className="group relative overflow-hidden border-2 border-pine bg-kraft-2">
              <img
                src={s.src}
                alt={s.cap}
                loading={i < 3 ? "eager" : "lazy"}
                className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
                  s.tall ? "h-[420px]" : "h-64"
                }`}
              />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 bg-gradient-to-t from-pine-900/92 via-pine-900/40 to-transparent p-4">
                <span>
                  <span className="block font-display text-xl text-kraft">{s.cap}</span>
                  <span className="text-[0.74rem] text-kraft/75">{s.sub}</span>
                </span>
                <Camera
                  size={17}
                  className="shrink-0 text-persimmon opacity-0 transition-opacity group-hover:opacity-100"
                />
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
