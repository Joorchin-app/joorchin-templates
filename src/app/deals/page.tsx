import Link from "next/link";
import type { Metadata } from "next";
import PartCard from "@/components/part-card";
import { listParts } from "@/lib/queries";
import { formatAmount, formatNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تخفیف‌های هفتگی — فروش مازاد انبار",
  description:
    "تخفیف واقعی روی قطعات مازاد انبار. همان ضمانت، همان مرجوعی، محدود به موجودی روی قفسه.",
};

export default async function DealsPage() {
  const result = await listParts({ dealsOnly: true, sort: "price-desc", perPage: 24 });
  const saving = result.items.reduce(
    (total, part) => total + Math.max(0, (part.compareAtCents ?? 0) - part.priceCents),
    0,
  );

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 radial-glow opacity-70" />
        <div className="absolute inset-0 grid-lines opacity-20" />
        <div className="shell relative py-12 lg:py-16">
          <span className="chip bg-amber-glow/15 text-amber-glow ring-1 ring-amber-glow/30">
            فروش مازاد انبار · به‌روزرسانی هفتگی
          </span>
          <h1 className="display mt-5 text-3xl text-white sm:text-5xl">
            {formatNumber(result.total)} قطعه با تخفیف واقعی
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-loose text-zinc-400">
            هزینه‌ی فضای انبار از حاشیه‌ی سود بیشتر است. این‌ها خطوطی هستند که بیش از حد از آن‌ها
            نگه داشته‌ایم و برای جابه‌جایی قیمت‌گذاری شده‌اند — با همان ضمانت و همان بازه‌ی مرجوعی
            ۳۶۵ روزه‌ی کالای با قیمت کامل. تعداد دقیقاً محدود به موجودی قفسه است.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <div className="card px-5 py-3">
              <p className="kicker">جمع تخفیف در این صفحه</p>
              <p className="mono mt-1 text-2xl font-bold text-amber-glow">{formatAmount(saving)}</p>
            </div>
            <div className="card px-5 py-3">
              <p className="kicker">تخفیف فعال</p>
              <p className="mono mt-1 text-2xl font-bold text-white">{formatNumber(result.total)}</p>
            </div>
            <div className="card px-5 py-3">
              <p className="kicker">ضمانت</p>
              <p className="mono mt-1 text-2xl font-bold text-white">بدون تغییر</p>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-10">
        {result.items.length === 0 ? (
          <p className="card p-12 text-center text-sm text-zinc-500">
            در حال حاضر خط تخفیف‌داری نداریم — تیم خرید قفسه را خالی کرده. سه‌شنبه دوباره سر بزنید.
          </p>
        ) : (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {result.items.map((part) => (
              <PartCard key={part.id} part={part} />
            ))}
          </div>
        )}
        <div className="mt-10 flex justify-center">
          <Link href="/catalog?sort=price-asc" className="btn-dark">
            مرور کاتالوگ کامل ←
          </Link>
        </div>
      </section>
    </div>
  );
}
