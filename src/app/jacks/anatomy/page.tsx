import Link from "next/link";
import type { Metadata } from "next";
import JackViewer from "@/components/jack/jack-viewer";
import { JACK_LABELS, JACK_SPECS } from "@/components/jack/jack-data";
import PartCard from "@/components/part-card";
import { listParts } from "@/lib/queries";
import { formatNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "درون یک جک ۲۰ تن — جداسازی سه‌بعدی تعاملی",
  description:
    "با اسکرول یک جک هیدرولیک شاسی‌بلند ۲۰ تن را در سه‌بعدی باز کنید. پانزده مجموعه‌ی قابل سرویس، از زین تا شاسی، که هر یک قطعه‌ی یدکی موجود است.",
};

export default async function JackAnatomyPage() {
  const jacks = await listParts({ category: "jacks", sort: "rating", perPage: 4 });

  return (
    <div>
      <header className="shell flex flex-wrap items-end justify-between gap-4 py-6 lg:py-8">
        <div>
          <nav className="flex items-center gap-2 text-[11px] text-zinc-500">
            <Link href="/" className="hover:text-white">
              خانه
            </Link>
            <span>/</span>
            <Link href="/jacks" className="hover:text-white">
              جک و بالابر
            </Link>
            <span>/</span>
            <span className="text-zinc-300">جداسازی سه‌بعدی</span>
          </nav>
          <h1 className="display mt-3 text-2xl text-white sm:text-4xl">
            یک جک ۲۰ تن را <span className="text-accent">باز کنید</span>
          </h1>
        </div>
        <p className="max-w-sm text-sm leading-loose text-zinc-400">
          اسکرول کنید تا قطعات از هم جدا شوند. چیزی را نکشید — کل جداسازی با موقعیت اسکرول شما
          کنترل می‌شود.
        </p>
      </header>

      <JackViewer />

      <section className="shell grid gap-8 py-16 lg:grid-cols-[1fr_1.2fr] lg:py-20">
        <div>
          <p className="eyebrow">مشخصات فنی</p>
          <h2 className="display mt-2 text-3xl text-white sm:text-4xl">JX-20 در یک نگاه</h2>
          <p className="mt-4 text-sm leading-loose text-zinc-400">
            مدلی که همین حالا باز کردید، ساخت مرجع ما است: یک جک شاسی‌بلند دوپیستونه با ظرفیت محور
            بارگذاری‌شده. هر اندازه‌ی دیگر در رده — از ۳ تا ۵۰ تن — از همان مجموعه‌ها با ابعاد
            متفاوت ساخته می‌شود.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/jacks" className="btn-primary">
              دیدن کل رده‌ی جک
            </Link>
            <Link href="/catalog?category=jacks&q=کیت" className="btn-dark">
              کیت سرویس و واشر
            </Link>
          </div>
        </div>
        <dl className="card grid divide-y divide-white/5 overflow-hidden sm:grid-cols-2 sm:divide-y-0">
          {JACK_SPECS.map((spec, index) => (
            <div
              key={spec.label}
              className={`flex items-baseline justify-between gap-4 px-5 py-3.5 sm:border-white/5 ${
                index % 2 === 0 ? "sm:border-s" : ""
              } ${index >= 2 ? "sm:border-t" : ""}`}
            >
              <dt className="text-xs text-zinc-500">{spec.label}</dt>
              <dd className="mono text-end text-sm text-zinc-100">{spec.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="border-y border-white/10 bg-surface/30 py-16 lg:py-20">
        <div className="shell">
          <p className="eyebrow">ساخته‌شده برای سرویس‌پذیری</p>
          <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
            هر مجموعه، یک قطعه‌ی یدکی موجود است
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-loose text-zinc-400">
            جک در یک تعمیرگاه فعال هر ساعتی که روی میز نیست، درآمد از دست می‌دهد. پس هیچ قطعه‌ای
            برای دور انداختن ساخته نشده: قطعه‌ی فرسوده را عوض کنید، چهارده تای دیگر را نگه دارید و
            به کار ادامه دهید.
          </p>
          <div className="card mt-8 overflow-x-auto">
            <table className="w-full min-w-[640px] text-sm">
              <thead>
                <tr className="border-b border-white/5 text-start text-[11px] text-zinc-500">
                  <th className="px-5 py-3">شماره</th>
                  <th className="px-5 py-3">مجموعه</th>
                  <th className="px-5 py-3">مشخصات</th>
                  <th className="px-5 py-3">شماره قطعه</th>
                  <th className="px-5 py-3">موجودی</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {JACK_LABELS.map((label) => (
                  <tr key={label.key} className="transition hover:bg-surface-2/40">
                    <td className="mono px-5 py-3 text-accent">{formatNumber(label.no)}</td>
                    <td className="px-5 py-3 font-semibold text-white">{label.title}</td>
                    <td className="px-5 py-3 text-zinc-400">{label.spec}</td>
                    <td className="code px-5 py-3 text-zinc-300">{label.sku}</td>
                    <td className="mono px-5 py-3 text-[11px] text-mint">موجود در انبار</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="shell py-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">خرید رده</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">همین‌طور ساخته می‌شوند</h2>
          </div>
          <Link href="/catalog?category=jacks" className="btn-dark">
            همه‌ی {formatNumber(jacks.total)} جک و ابزار ←
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {jacks.items.map((part) => (
            <PartCard key={part.id} part={part} />
          ))}
        </div>
      </section>
    </div>
  );
}
