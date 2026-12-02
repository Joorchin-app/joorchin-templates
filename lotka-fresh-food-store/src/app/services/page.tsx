import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowLeft,
  BadgePercent,
  Banknote,
  CreditCard,
  FileText,
  MapPin,
  RefreshCcw,
  Snowflake,
  Truck,
  Utensils,
} from "lucide-react";
import { faNum } from "@/lib/format";
import Reveal from "@/components/Reveal";
import PageHero from "@/components/PageHero";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "خدمات",
  description:
    "ارسال پیک اختصاصی، زنجیرهٔ سرد، سفارش رستوران و کافه، تخفیف تعداد و بازگشت کالا — خدمات لوتکا در لاهیجان و حومه.",
};

const STEPS = [
  { t: "سفارش شما", d: "تا ساعت ۱۸ همان روز ثبت شود، همان روز ارسال می‌شود." },
  { t: "وزن و بسته‌بندی", d: "توزین جلوی دوربین، کاغذ کرافت و بستهٔ عایق سرد." },
  { t: "کنترل کیفیت", d: "چشم، بو و دمای محصول پیش از خروج چک می‌شود." },
  { t: "پیک اختصاصی", d: "موتور لوتکا با کولهٔ یخ، تا درِ خانه بدون واسطه." },
];

const TIERS = [
  { from: "سفارش تا ۲٬۵۰۰٬۰۰۰ تومان", off: "۰٪", note: "قیمت عادی روز" },
  { from: "بالای ۲٬۵۰۰٬۰۰۰ تومان", off: "۷٪", note: "خودکار در فاکتور" },
  { from: "بالای ۵٬۰۰۰٬۰۰۰ تومان", off: "۱۲٪", note: "خودکار در فاکتور" },
  { from: "سفارش هفتگی رستوران", off: "توافقی", note: "حساب B2B لوتکا" },
  { from: "مشتری ثابت ماهانه", off: "۵٪ + امتیاز", note: "باشگاه مشتریان لوتکا" },
];

const ZONES = [
  "لاهیجان",
  "احمدسرگراب",
  "رودسر",
  "سیاهکل",
  "لنگرود",
  "کوچصفهان",
  "زیباکنار",
  "گلشن",
];

export default function ServicesPage() {
  return (
    <div>
      <PageHero
        eyebrow="خدمات لوتکا"
        title={
          <>
            از تختهٔ برش تا{" "}
            <span className="outline-fire">آشپزخانهٔ شما</span>
          </>
        }
        lead="لوتکا فقط فروشنده نیست؛ زنجیرهٔ سرد، توزین دقیق، فاکتور رسمی و پیک اختصاصی را خودمان مدیریت می‌کنیم تا تازگی از لحظهٔ صید تا سفره حفظ شود."
      />

      {/* مسیر سفارش */}
      <section className="mx-auto max-w-[1400px] px-4 py-14">
        <h2 className="mb-8 text-4xl text-pine">مسیر سفارش شما</h2>
        <ol className="grid gap-4 md:grid-cols-4">
          {STEPS.map((s, i) => (
            <Reveal key={s.t} delay={i * 0.08}>
              <li className="card-counter h-full p-5">
                <span className="font-display text-5xl text-persimmon/80 tabular-nums">
                  {faNum(i + 1)}
                </span>
                <h3 className="mt-2 text-2xl text-pine">{s.t}</h3>
                <p className="mt-1.5 text-[0.84rem] leading-7 text-ink/65">{s.d}</p>
              </li>
            </Reveal>
          ))}
        </ol>
      </section>

      {/* B2B */}
      <section id="b2b" className="paper-grain scroll-mt-32 border-y-2 border-pine bg-pine text-kraft">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-16 lg:grid-cols-[1.1fr_1fr]">
          <div>
            <span className="stamp stamp-dashed !text-sage-2">سفارش سازمانی</span>
            <h2 className="mt-3 text-4xl text-white sm:text-5xl">
              رستوران، کافه و هتل‌ها
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-8 text-kraft/75">
              حساب ویژهٔ B2B لوتکا برای آشپزخانه‌هایی که هر هفته یک لیست ثابت
              دارند: سفارش هفتگی زمان‌بندی‌شده، تحویل پیش از باز کردن مغازه،
              فاکتور رسمی با شناسهٔ مالیاتی و امکان حساب اعتباری برای مشتری‌های
              قدیمی.
            </p>
            <ul className="mt-6 grid gap-3 text-sm sm:grid-cols-2">
              {[
                { i: Utensils, t: "لیست هفتگی ثابت" },
                { i: FileText, t: "فاکتور رسمی و مالیاتی" },
                { i: Truck, t: "تحویل ساعتی پیش از باز شدن" },
                { i: BadgePercent, t: "قیمت عمدهٔ توافقی" },
              ].map(({ i: Icon, t }) => (
                <li key={t} className="flex items-center gap-2 text-kraft/85">
                  <Icon size={16} className="text-persimmon" />
                  {t}
                </li>
              ))}
            </ul>
            <Link href="/contact" className="btn btn-fire mt-7">
              درخواست حساب B2B
              <ArrowLeft size={16} />
            </Link>
          </div>

          <div className="border-2 border-kraft/25 bg-pine-900/60 p-6">
            <h3 className="text-2xl text-white">چه چیزی تحویل می‌گیرید؟</h3>
            <dl className="mt-4 space-y-3 text-sm">
              {[
                ["وزن دقیق", "بدون آب‌اندازی و بدون پرکردن بسته"],
                ["دمای کنترل‌شده", "گزارش دما با هر سفارش بالای ۱۰ کیلو"],
                ["بسته‌بندی جدا", "هر آیتم برای هر ظرف، برچسب‌خورده"],
                ["جایگزین فوری", "اگر صید روز تمام شد، هماهنگی قبل از ارسال"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 border-b border-kraft/15 pb-2">
                  <dt className="font-bold text-kraft">{k}</dt>
                  <dd className="text-left text-kraft/70">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* تخفیف‌ها */}
      <section id="bulk" className="mx-auto max-w-[1400px] scroll-mt-32 px-4 py-14">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="stamp stamp-dashed text-pine">تخفیف‌ها</span>
            <h2 className="mt-3 text-4xl text-pine">پلکانی و وفاداری</h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-ink/65">
            تخفیف‌ها هنگام تسویه به‌صورت خودکار محاسبه می‌شوند؛ نیازی به وارد کردن
            کد تخفیف نیست.
          </p>
        </div>

        <div className="overflow-x-auto border-2 border-pine">
          <table className="w-full min-w-[540px] bg-[#fbf7ee] text-sm">
            <thead className="bg-pine text-kraft">
              <tr>
                <th className="px-4 py-3 text-right font-bold">سطح سفارش</th>
                <th className="px-4 py-3 text-right font-bold">تخفیف</th>
                <th className="px-4 py-3 text-right font-bold">نحوهٔ اعمال</th>
              </tr>
            </thead>
            <tbody>
              {TIERS.map((t, i) => (
                <tr key={t.from} className={i % 2 ? "bg-kraft-2/50" : ""}>
                  <td className="border-t border-pine/20 px-4 py-3 font-semibold">{t.from}</td>
                  <td className="border-t border-pine/20 px-4 py-3 font-black text-persimmon-600 tabular-nums">
                    {t.off}
                  </td>
                  <td className="border-t border-pine/20 px-4 py-3 text-ink/65">{t.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
            {
              i: CreditCard,
              t: "پرداخت آنلاین",
              d: "درگاه جورچین، بازگشت خودکار به صفحهٔ سفارش و تأیید لحظه‌ای.",
            },
            {
              i: Banknote,
              t: "پرداخت در محل",
              d: "نقد یا کارتخوان هنگام تحویل؛ برای سفارش‌های زیر " + faNum(3000000) + " تومان.",
            },
            {
              i: RefreshCcw,
              t: "بازگشت کالا",
              d: "در صورت نگهداری درست و رعایت زنجیرهٔ سرد، تا ۲۴ ساعت پس از تحویل.",
            },
          ].map(({ i: Icon, t, d }) => (
            <div key={t} className="card-counter p-5">
              <Icon size={22} className="text-pine" />
              <h3 className="mt-3 text-2xl text-pine">{t}</h3>
              <p className="mt-1.5 text-[0.84rem] leading-7 text-ink/65">{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* پوشش ارسال */}
      <section className="paper-grain border-y-2 border-pine bg-sea/95 text-kraft">
        <div className="mx-auto max-w-[1400px] px-4 py-14">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="stamp stamp-dashed !text-kraft/70">محدودهٔ ارسال</span>
              <h2 className="mt-3 text-4xl text-white">لاهیجان و حومه تا ۳۰ کیلومتر</h2>
            </div>
            <Snowflake size={40} className="text-kraft/50" />
          </div>

          <ul className="mt-7 flex flex-wrap gap-2.5">
            {ZONES.map((z) => (
              <li
                key={z}
                className="flex items-center gap-1.5 border border-kraft/40 bg-pine/30 px-3 py-1.5 text-sm font-semibold"
              >
                <MapPin size={14} className="text-persimmon" />
                {z}
              </li>
            ))}
          </ul>

          <div className="mt-8 grid gap-4 border-t border-kraft/25 pt-6 text-sm sm:grid-cols-3">
            <p>
              <b className="text-white">ارسال رایگان:</b> سفارش‌های بالای{" "}
              {faNum(2000000)} تومان در سطح شهر.
            </p>
            <p>
              <b className="text-white">زمان تحویل:</b> ۴ ساعت پس از ثبت، در بازهٔ
              ۹ تا ۲۱.
            </p>
            <p>
              <b className="text-white">تحویل حضوری:</b> لاهیجان، طاهرخانی، پلاک{" "}
              {faNum(14)}، هر روز ۸ تا ۲۲.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
