import Link from "next/link";
import type { Metadata } from "next";
import { getBrandCounts, getBrands, getSiteStats } from "@/lib/queries";
import { formatNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "خطوط سازنده‌ای که عرضه می‌کنیم",
  description:
    "ده خط تولیدی از تأمین‌کننده‌های کارخانه تا متخصصان موتوراسپرت، با عمق موجودی در ۳۸ شعبه.",
};

const TIER_STYLES: Record<string, string> = {
  performance: "bg-accent/15 text-accent-soft ring-accent/30",
  premium: "bg-violet-500/15 text-violet-300 ring-violet-500/30",
  oem: "bg-mint/15 text-mint ring-mint/30",
  value: "bg-amber-glow/15 text-amber-glow ring-amber-glow/30",
};

const TIER_LABELS: Record<string, string> = {
  performance: "عملکردی",
  premium: "پرمیوم",
  oem: "اصل کارخانه",
  value: "اقتصادی",
};

export default async function BrandsPage() {
  const [brandList, counts, stats] = await Promise.all([getBrands(), getBrandCounts(), getSiteStats()]);

  return (
    <div className="shell py-12 lg:py-16">
      <header className="max-w-3xl">
        <p className="eyebrow">شبکه‌ی تأمین</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-5xl">
          {stats.brands} خط تولیدی، {formatNumber(stats.parts)} کد کالا
        </h1>
        <p className="mt-4 text-sm leading-loose text-zinc-400">
          از هر خط زیر مستقیم و کارخانه‌ای خرید می‌کنیم — بدون واسطه و بدون ریسک واردات غیررسمی.
          نتیجه‌اش ردپایی کامل روی شماره‌ی بچ، تسویه‌ی ضمانت توسط خود ما به‌جای ارجاع به تأمین‌کننده،
          و قیمتی که ثابت می‌ماند.
        </p>
      </header>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {brandList.map((brand) => (
          <article key={brand.id} className="card p-6 transition hover:ring-white/15">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="display text-xl text-white">
                  <span dir="ltr">{brand.name}</span>
                </p>
                <p className="kicker mt-1">
                  {brand.country} · تأسیس {formatNumber(brand.foundedYear)}
                </p>
              </div>
              <span className={`chip ring-1 ${TIER_STYLES[brand.tier] ?? TIER_STYLES.value}`}>
                {TIER_LABELS[brand.tier] ?? brand.tier}
              </span>
            </div>
            <p className="mt-4 text-sm leading-loose text-zinc-400">{brand.description}</p>
            <div className="mt-6 flex items-center justify-between gap-4">
              <span className="mono text-xs text-zinc-500">
                {formatNumber(counts.get(brand.slug) ?? 0)} کد کالا در انبار
              </span>
              <Link href={`/catalog?brand=${brand.slug}`} className="btn-dark h-10 text-xs">
                خرید {brand.name} ←
              </Link>
            </div>
          </article>
        ))}
      </div>

      <section className="panel mt-12 grid gap-6 p-8 lg:grid-cols-3 lg:p-10">
        {[
          {
            title: "خرید مستقیم از کارخانه",
            body: "۹۴٪ موجودی مستقیم از سازنده می‌رسد و شماره‌ی بچ در لحظه‌ی ورود ثبت می‌شود.",
          },
          {
            title: "ضمانت را خودمان تسویه می‌کنیم",
            body: "مطالبه‌های ضمانت در ۴۸ ساعت توسط آپکس‌فورج تسویه می‌شود. پیگیری از تأمین‌کننده کار ما است، نه شما.",
          },
          {
            title: "بازرسی جنس تقلبی",
            body: "هر کارتن ورودی با پروفایل بسته‌بندی، وزن و کیفیت برچسب مقایسه می‌شود. سال گذشته دو خط کامل را رد کردیم.",
          },
        ].map((item) => (
          <div key={item.title}>
            <h2 className="display text-sm text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-loose text-zinc-400">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
