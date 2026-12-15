import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Award, BadgeCheck, Scissors, Store, Truck } from "lucide-react";
import Reveal from "@/components/site/Reveal";
import SectionHead from "@/components/site/SectionHead";
import { getSiteConfig, readContent } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "خدمات" };

type ServiceItem = { key: string; title: string; body: string; icon: string };

const ICONS: Record<string, typeof Truck> = {
  truck: Truck,
  scissors: Scissors,
  store: Store,
  badge: BadgeCheck,
};

const DETAILS: Record<string, { title: string; points: string[] }> = {
  delivery: {
    title: "ارسال و زنجیرهٔ سرد",
    points: [
      "سفارش تا ساعت ۱۴ همان روز پیشِ راه می‌افتد",
      "کیف یخ‌خورده و پیک اختصاصی، نه پست عادی",
      "لاهیجان: همان روز · رشت و بندرانزلی: فردا صبح",
      "رایگان بالای سقف اعلام‌شده در نوار بالای سایت",
    ],
  },
  cleaning: {
    title: "تمیزکاری و فیله‌بندی",
    points: [
      "پولک‌گیری و شکم‌پارکی ماهی، بدون هزینه",
      "فیله، استخوان‌گیری و برش ضخامت دلخواه",
      "تکه‌کردن مرغ: سینه، ران، بال، ریزه",
      "بندبندی و بسته‌بندی کرافتی پیش از ارسال",
    ],
  },
  b2b: {
    title: "سفارش رستوران و کافه",
    points: [
      "قیمت عمده و پرداخت ماهانه برای مشتریان ثابت",
      "فاکتور رسمی با شناسهٔ مالیاتی",
      "تحویل ثابت هفتگی در ساعت توافق‌شده",
      "پشتیبانی اختصاصی در واتساپ و تلفن",
    ],
  },
  bulk: {
    title: "تخفیف تعداد و وفاداری",
    points: [
      "از ده کیلو به بالا قیمت پیشخوان اعمال می‌شود",
      "اعتبار ماهانه برای مشتریان پرتکرار",
      "بسته‌های مناسبتی با بند روبان و کارت دست‌نویس",
      "اعلان ورود بار تازه برای مشتریان ثبت‌نام‌شده",
    ],
  },
};

export default async function ServicesPage() {
  const [site, services, home] = await Promise.all([
    getSiteConfig(),
    readContent<ServiceItem[]>("services"),
    readContent<{ servicesTitle: string }>("home"),
  ]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <header className="border-b-4 border-pine pb-8">
        <span className="eyebrow text-persimmon">پشت پیشخوان</span>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.2] text-pine">
          {home.servicesTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-[0.97rem] leading-8 text-ink-soft">
          لوتکا فقط فروشنده نیست؛ بخش بزرگی از کار همان‌جایی انجام می‌شود که
          مشتری می‌ایستد. همهٔ این خدمات در قیمت روی تگ حساب شده‌اند.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {(services ?? []).map((s, i) => {
          const Icon = ICONS[s.icon] ?? Award;
          const detail = DETAILS[s.key] ?? null;
          return (
            <Reveal key={s.key ?? i} delay={i * 0.06}>
              <article
                id={s.key}
                className="flex h-full flex-col border border-kraft-line bg-paper p-6 transition-shadow hover:shadow-lift"
              >
                <div className="flex items-start gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center border-2 border-pine text-pine">
                    <Icon size={22} />
                  </span>
                  <div>
                    <span className="num text-sm text-sage">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <h2 className="mt-1 font-display text-xl text-pine">{s.title}</h2>
                  </div>
                </div>
                <p className="mt-4 text-[0.93rem] leading-8 text-ink-soft">{s.body}</p>
                {detail && (
                  <ul className="mt-5 grid gap-2 border-t border-kraft-line pt-4">
                    {detail.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-[0.87rem] text-ink-soft">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-persimmon" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            </Reveal>
          );
        })}
      </div>

      <Reveal className="mt-12 grid gap-6 border-4 border-pine bg-kraft p-7 sm:p-9 md:grid-cols-12">
        <div className="md:col-span-8">
          <span className="eyebrow text-persimmon">سفارش ویژه</span>
          <h2 className="mt-3 font-display text-[clamp(1.4rem,3vw,2.1rem)] leading-[1.35] text-pine">
            منوی خاص، بار کمیاب یا سفارش مهمانی؟
          </h2>
          <p className="mt-3 max-w-2xl text-[0.94rem] leading-8 text-ink-soft">
            برای جشن‌ها، رستوران‌ها و سفارش‌های بالای ده کیلو، پیشخوان‌دار با شما
            هماهنگ می‌کند تا بار از قبل کنار گذاشته شود.
          </p>
        </div>
        <div className="flex items-end justify-start gap-3 md:col-span-4 md:justify-end">
          <a href={`tel:${site.phoneHref}`} className="btn-solid">
            تماس با پیشخوان
            <ArrowLeft size={17} />
          </a>
        </div>
      </Reveal>

      <div className="mt-10">
        <Link
          href="/faq"
          className="group inline-flex items-center gap-1.5 text-sm font-bold text-persimmon-deep hover:underline"
        >
          سوالات متداول
          <ArrowLeft size={15} className="transition-transform group-hover:-translate-x-1" />
        </Link>
      </div>
    </div>
  );
}
