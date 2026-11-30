import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import PartCard from "@/components/part-card";
import { listParts } from "@/lib/queries";
import { formatNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "جک و بالابر — جک‌های تعمیرگاهی ۳ تا ۵۰ تن",
  description:
    "جک‌های شاسی‌بلند، بادی-هیدرولیک، بطری و پل برای تعمیرگاه‌ها. تست‌شده با بار ۱۲۵٪، قابل بازسازی و همراه کیت بازسازی کامل.",
};

const TIERS = [
  {
    range: "۳ تا ۵ تن",
    title: "خودروی سواری و کامیونت",
    body: "جک‌های شاسی‌بلند کوتاه و جک‌های بطری که زیر خودروهای اسپرت، شاسی‌بلند و ون می‌روند.",
    query: "۵ تن",
  },
  {
    range: "۱۰ تا ۲۰ تن",
    title: "ون، اتوبوس و نیمه‌سنگین",
    body: "جک‌های شاسی‌بلند و بادی-هیدرولیک محور با ارتفاع کافی برای کامیون‌های توزیع بارگذاری‌شده و اتوبوس.",
    query: "۲۰ تن",
  },
  {
    range: "۳۰ تا ۵۰ تن",
    title: "کامیون سنگین و تریلر",
    body: "جک‌های پل و جک‌های بطری ۵۰ تن برای تریلی، تراکتور کلاس ۸ و ماشین‌آلات.",
    query: "۵۰ تن",
  },
];

const COMPARISON = [
  { type: "جک شاسی‌بلند", capacity: "۳ تا ۱۰ تن", speed: "سریع", bestFor: "کار روزانه، خودروی سبک تا کامیونت" },
  { type: "جک بادی-هیدرولیک محور", capacity: "۱۰ تا ۳۰ تن", speed: "سریع‌ترین", bestFor: "انبار ناوگان، خودروهای تجاری" },
  { type: "جک بطری", capacity: "۱۲ تا ۵۰ تن", speed: "کندتر", bestFor: "ارتفاع کم، سرویس خارج از تعمیرگاه" },
  { type: "جک پل کامیون", capacity: "۲۵ تا ۵۰ تن", speed: "سریع", bestFor: "کامیون کلاس ۸، تریلر، اتوبوس" },
  { type: "جک گیربکس", capacity: "۰٫۷ تا ۳ تن", speed: "کنترل‌شده", bestFor: "خارج‌کردن گیربکس و انتقال قدرت" },
];

export default async function JacksPage() {
  const result = await listParts({ category: "jacks", sort: "price-asc", perPage: 24 });

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src="/images/jacks-shop.jpg"
            alt="تجهیزات سنگین بالابر در کارگاه تعمیر کامیون"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-ink via-ink/85 to-ink/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/60" />
          <div className="grid-lines absolute inset-0 opacity-30" />
        </div>
        <div className="shell relative py-16 lg:py-24">
          <span className="chip bg-accent/15 text-accent ring-1 ring-accent/30">
            خط ApexForge Lift · برای تعمیرگاه‌ها
          </span>
          <h1 className="display mt-5 max-w-4xl text-4xl text-white sm:text-6xl lg:text-7xl">
            جک برای تعمیرگاه‌هایی که
            <br />
            <span className="text-accent">برای بالا بردن پول می‌گیرند.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-loose text-zinc-300">
            {formatNumber(result.total)} جک، پایه جک و کیت سرویس با ظرفیت ۳ تا ۵۰ تن. هر دستگاه پیش
            از ارسال با بار ۱۲۵٪ تست می‌شود، گواهی تست بار همراهش ارسال می‌شود و از قطعات یدکی قابل
            بازسازی است.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="#range" className="btn-primary px-7 py-4">
              مرور رده‌ها
            </Link>
            <Link href="/jacks/anatomy" className="btn-dark px-7 py-4">
              ◈ یک جک را در سه‌بعدی ببینید
            </Link>
          </div>
        </div>
      </section>

      <section className="shell py-14 lg:py-16">
        <div className="grid gap-4 md:grid-cols-3">
          {TIERS.map((tier) => (
            <Link
              key={tier.range}
              href={`/catalog?category=jacks&q=${encodeURIComponent(tier.query)}`}
              className="group card p-6 transition hover:-translate-y-1 hover:ring-white/20"
            >
              <p className="display text-3xl text-accent">{tier.range}</p>
              <h2 className="mt-3 text-base font-semibold text-white">{tier.title}</h2>
              <p className="mt-2 text-sm leading-loose text-zinc-400">{tier.body}</p>
              <p className="mono mt-5 text-[11px] font-semibold text-zinc-500 transition group-hover:text-white">
                خرید این رده ←
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section id="range" className="shell scroll-mt-40">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">رده‌ی محصول</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
              {formatNumber(result.total)} محصول بالابر
            </h2>
          </div>
          <Link href="/catalog?category=jacks" className="btn-dark">
            فیلتر و مرتب‌سازی در کاتالوگ ←
          </Link>
        </div>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {result.items.map((part) => (
            <PartCard key={part.id} part={part} />
          ))}
        </div>
      </section>

      <section className="shell mt-20">
        <p className="eyebrow">کدام جک؟</p>
        <h2 className="display mt-2 text-3xl text-white sm:text-4xl">انتخاب نوع درست</h2>
        <div className="card mt-8 overflow-x-auto">
          <table className="w-full min-w-[620px] text-sm">
            <thead>
              <tr className="border-b border-white/5 text-start text-[11px] text-zinc-500">
                <th className="px-5 py-3">نوع</th>
                <th className="px-5 py-3">ظرفیت</th>
                <th className="px-5 py-3">سرعت بالا بردن</th>
                <th className="px-5 py-3">بهترین کاربرد</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {COMPARISON.map((row) => (
                <tr key={row.type} className="transition hover:bg-surface-2/40">
                  <td className="px-5 py-3 font-semibold text-white">{row.type}</td>
                  <td className="mono px-5 py-3 text-zinc-300">{row.capacity}</td>
                  <td className="px-5 py-3 text-zinc-400">{row.speed}</td>
                  <td className="px-5 py-3 text-zinc-400">{row.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="shell mt-16">
        <div className="panel relative overflow-hidden p-8 lg:p-12">
          <div className="radial-glow absolute inset-0 opacity-60" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">تعاملی</p>
              <h2 className="display mt-3 text-3xl text-white sm:text-4xl">
                خرید پیش از آن که ببینید از داخل چیست
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-loose text-zinc-400">
                با اسکرول، یک جداسازی سه‌بعدی از جک مرجع ۲۰ تن ما را ببینید. پانزده مجموعه یکی‌یکی
                جدا می‌شوند، هر کدام با مشخصات و شماره‌ی قطعه‌ی یدکی خودش.
              </p>
              <Link href="/jacks/anatomy" className="btn-primary mt-6 px-7 py-4">
                باز کردن جداسازی سه‌بعدی
              </Link>
            </div>
            <ul className="space-y-3 text-sm leading-loose text-zinc-300">
              {[
                "تست بار با ۱۲۵٪ ظرفیت نامی",
                "گواهی تست بار در هر جعبه",
                "هر مجموعه به‌صورت قطعه‌ی یدکی موجود است",
                "۳۶ ماه ضمانت سازه",
                "ارسال یک‌روزه از ۳۸ شعبه",
              ].map((line) => (
                <li key={line} className="flex items-center gap-3">
                  <span className="text-mint">✓</span>
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
