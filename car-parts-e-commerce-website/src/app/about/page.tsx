import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { getSiteStats } from "@/lib/queries";
import { formatNumber } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "درباره‌ی گروه قطعات آپکس‌فورج",
  description:
    "از یک پیشخوان دو بالایی در دیترویت سال ۱۹۷۹ تا ۳۸ شعبه و ۱۴۲٬۰۰۰ کد کالا. چطور خرید می‌کنیم، تأیید می‌کنیم و ارسال می‌کنیم.",
};

const TIMELINE = [
  {
    year: "۱۹۷۹",
    title: "پیشخوان دو بالایی در دیترویت",
    body: "فرانک و آدا کواک یک پیشخوان برای تأمین قطعات ترمز شش تعمیرگاه محلی باز کردند.",
  },
  {
    year: "۱۹۸۸",
    title: "اولین انبار",
    body: "۱۸ هزار فوت مربع در وارن، میشیگان. نخستین حساب مستقیم با یک سازنده‌ی ترمز.",
  },
  {
    year: "۱۹۹۶",
    title: "کاتالوگ دیجیتال شد",
    body: "داده‌ی تطبیق از میکروفیلم به پایگاه‌داده‌ی جست‌وجوپذیر منتقل شد — دوازده سال زودتر از عرف صنعت.",
  },
  {
    year: "۲۰۰۴",
    title: "گسترش ساحل غربی",
    body: "مرکز توزیع رینو افتتاح شد و دو روز از زمان ارسال غرب آمریکا کم کرد.",
  },
  {
    year: "۲۰۱۱",
    title: "بخش عملکردی",
    body: "ApexForge Performance در محور ترمز و جلوبندی تأییدشده روی پیست راه‌اندازی شد.",
  },
  {
    year: "۲۰۱۸",
    title: "شبکه‌ی اروپا",
    body: "مراکز روتردام و برشا همان وعده‌ی یک‌روزه را به ۱۱ بازار اروپایی آوردند.",
  },
  {
    year: "۲۰۲۳",
    title: "یک دفتر واحد",
    body: "هر ۳۸ شعبه روی یک دفتر موجودی لحظه‌ای یکسان قرار گرفتند.",
  },
];

const VALUES = [
  {
    title: "تطبیق مهم‌تر از حاشیه‌ی سود",
    body: "ترجیح می‌دهیم فروش را از دست بدهیم تا قطعه‌ای بفرستیم که جا نمی‌شود. فهرست‌ها تا زمان حل اختلاف باقی می‌مانند، نه بعد از شکایت مشتری.",
  },
  {
    title: "موجودی قابل ردیابی",
    body: "شماره‌ی بچ روی ۹۴٪ حجم ورودی ثبت می‌شود. اگر سازنده اطلاعیه بدهد، می‌توانیم هر واحد فروخته‌شده‌ی مرتبط را پیدا کنیم.",
  },
  {
    title: "هزینه را خودمان می‌پردازیم",
    body: "مطالبه‌های ضمانت و تطبیق در ۴۸ ساعت توسط آپکس‌فورج تسویه می‌شود. پیگیری از تأمین‌کننده مشکل ما است، نه شما.",
  },
];

export default async function AboutPage() {
  const stats = await getSiteStats();

  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <Image
            src="/images/facility.jpg"
            alt="فضای داخلی مرکز توزیع آپکس‌فورج"
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/90 via-ink/85 to-ink" />
          <div className="absolute inset-0 grid-lines opacity-30" />
        </div>
        <div className="shell relative py-16 lg:py-24">
          <p className="eyebrow">از سال ۱۹۷۹</p>
          <h1 className="display mt-3 max-w-3xl text-3xl text-white sm:text-6xl">
            شرکتی از قطعات که به دست آدمکاران مدیریت می‌شود
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-loose text-zinc-300">
            دو نفر پشت یک پیشخوان در دیترویت؛ امروز {formatNumber(stats.parts)} کد کالا در ۳۸ شعبه و
            چهار مرکز مرتب‌سازی. همچنان در کنترل خانواده و همچنان قطعاتی که می‌فروشیم را قبل از
            فهرست‌کردن روی خودروهای خودمان نصب می‌کنیم.
          </p>
          <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { label: "قطعه‌ی انبارشده", value: formatNumber(stats.parts) },
              { label: "خودروهای پوشش‌داده", value: `${stats.vehicles} پلتفرم` },
              { label: "تعمیرگاه تأمین‌شده", value: "۴٬۱۰۰" },
              { label: "میانگین امتیاز", value: `${stats.avgRating} از ۵` },
            ].map((item) => (
              <div key={item.label} className="card p-4">
                <dt className="kicker">{item.label}</dt>
                <dd className="display mt-1 text-2xl text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="shell py-16">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
          <div>
            <p className="eyebrow">روش کار ما</p>
            <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
              هیچ کارتنی بدون بازرسی از انبار خارج نمی‌شود
            </h2>
            <p className="mt-4 text-sm leading-loose text-zinc-400">
              هر کارتن در لحظه‌ی ورود بازرسی می‌شود: پروفایل بسته‌بندی، وزن واحد و کیفیت برچسب‌زنی.
              هر مورد خارج از مشخصات قرنطینه می‌شود و کل بچ رد می‌شود، حتی اگر منجر به نبود موجودی
              شود. سال گذشته دو محموله‌ی کامل کانتینری را رد کردیم.
            </p>
            <p className="mt-4 text-sm leading-loose text-zinc-400">
              در سمت خروج، برداشت‌کننده هر ردیف را اسکن می‌کند، کارتن با جرم مورد انتظار توزین
              می‌شود و عکس کارتن بسته‌شده به مدت ۹۰ روز با شماره‌ی سفارش شما نگه‌داری می‌شود. به این
              ترتیب دقت برداشت ۹۹٫۹۴٪ را حفظ می‌کنیم.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/catalog" className="btn-primary">
                مرور کاتالوگ
              </Link>
              <Link href="/support#trade" className="btn-dark">
                باز کردن حساب تعاونی
              </Link>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div key={value.title} className="card p-6">
                <h3 className="display text-sm text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-loose text-zinc-400">{value.body}</p>
              </div>
            ))}
            <div className="card relative overflow-hidden sm:col-span-2">
              <div className="relative h-44">
                <Image
                  src="/images/cat-brakes.jpg"
                  alt="خط ترمز آپکس‌فورج"
                  fill
                  sizes="(max-width: 1024px) 90vw, 600px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                <p className="display absolute bottom-4 start-5 text-lg text-white">
                  ApexForge Performance · تأییدشده روی پیست
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="network" className="border-y border-white/10 bg-surface/30 py-16">
        <div className="shell">
          <p className="eyebrow">نقاط عطف</p>
          <h2 className="display mt-2 text-3xl text-white sm:text-4xl">
            چهل‌وشش سال نگه‌داری موجودی
          </h2>
          <ol className="mt-10 space-y-0">
            {TIMELINE.map((item, index) => (
              <li key={item.year} className="grid gap-4 sm:grid-cols-[110px_1fr] sm:gap-8">
                <div className="flex items-center gap-4 sm:block">
                  <p className="mono text-xl font-bold text-accent">{item.year}</p>
                  {index < TIMELINE.length - 1 ? (
                    <span className="hidden h-full w-px bg-white/10 sm:block sm:h-8" />
                  ) : null}
                </div>
                <div className="pb-8">
                  <p className="text-base font-semibold text-white">{item.title}</p>
                  <p className="mt-1 max-w-2xl text-sm leading-loose text-zinc-400">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="careers" className="shell py-16">
        <div className="panel grid gap-8 p-8 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:p-12">
          <div>
            <p className="eyebrow">فرصت‌های شغلی</p>
            <h2 className="display mt-3 text-2xl text-white sm:text-4xl">
              ۱٬۲۴۰ نفر، بیشترشان خودرودوست
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-loose text-zinc-400">
              تکنسین‌ها را به نقش‌های محصولی می‌آوریم، راننده‌ها را به نقش‌های لجستیک و هزینه‌ی
              گواهی ASE را می‌پردازیم. اگر می‌دانید جدول گشتاور چرا مهم است، می‌خواهیم صحبت کنیم.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/support#contact" className="btn-primary">
                ارسال رزومه
              </Link>
              <span className="kicker flex items-center">
                ۱۴ فرصت باز در ۶ مجموعه
              </span>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
              { label: "تیم", value: "۱٬۲۴۰" },
              { label: "شعبه", value: "۳۸" },
              { label: "مرکز مرتب‌سازی", value: "۴" },
              { label: "میانگین سابقه", value: "۷٫۲ سال" },
            ].map((row) => (
              <div key={row.label} className="card bg-surface-2/50 p-4">
                <dt className="kicker">{row.label}</dt>
                <dd className="display mt-1 text-xl text-white">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </div>
  );
}
