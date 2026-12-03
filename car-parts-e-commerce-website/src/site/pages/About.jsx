import { image as managedImage } from "@/lib/images";
import { Link } from "@/site/lib/router";
import { useAsync } from "@/site/lib/use-async";
import { getSiteStats } from "@/site/lib/data";
import { formatNumber } from "@/site/lib/format";
const TIMELINE = [
  {
    year: "\u06F1\u06F9\u06F7\u06F9",
    title: "\u067E\u06CC\u0634\u062E\u0648\u0627\u0646 \u062F\u0648 \u0628\u0627\u0644\u0627\u06CC\u06CC \u062F\u0631 \u062F\u06CC\u062A\u0631\u0648\u06CC\u062A",
    body: "\u0641\u0631\u0627\u0646\u06A9 \u0648 \u0622\u062F\u0627 \u06A9\u0648\u0627\u06A9 \u06CC\u06A9 \u067E\u06CC\u0634\u062E\u0648\u0627\u0646 \u0628\u0631\u0627\u06CC \u062A\u0623\u0645\u06CC\u0646 \u0642\u0637\u0639\u0627\u062A \u062A\u0631\u0645\u0632 \u0634\u0634 \u062A\u0639\u0645\u06CC\u0631\u06AF\u0627\u0647 \u0645\u062D\u0644\u06CC \u0628\u0627\u0632 \u06A9\u0631\u062F\u0646\u062F."
  },
  {
    year: "\u06F1\u06F9\u06F8\u06F8",
    title: "\u0627\u0648\u0644\u06CC\u0646 \u0627\u0646\u0628\u0627\u0631",
    body: "\u06F1\u06F8 \u0647\u0632\u0627\u0631 \u0641\u0648\u062A \u0645\u0631\u0628\u0639 \u062F\u0631 \u0648\u0627\u0631\u0646\u060C \u0645\u06CC\u0634\u06CC\u06AF\u0627\u0646. \u0646\u062E\u0633\u062A\u06CC\u0646 \u062D\u0633\u0627\u0628 \u0645\u0633\u062A\u0642\u06CC\u0645 \u0628\u0627 \u06CC\u06A9 \u0633\u0627\u0632\u0646\u062F\u0647\u200C\u06CC \u062A\u0631\u0645\u0632."
  },
  {
    year: "\u06F1\u06F9\u06F9\u06F6",
    title: "\u06A9\u0627\u062A\u0627\u0644\u0648\u06AF \u062F\u06CC\u062C\u06CC\u062A\u0627\u0644 \u0634\u062F",
    body: "\u062F\u0627\u062F\u0647\u200C\u06CC \u062A\u0637\u0628\u06CC\u0642 \u0627\u0632 \u0645\u06CC\u06A9\u0631\u0648\u0641\u06CC\u0644\u0645 \u0628\u0647 \u067E\u0627\u06CC\u06AF\u0627\u0647\u200C\u062F\u0627\u062F\u0647\u200C\u06CC \u062C\u0633\u062A\u200C\u0648\u062C\u0648\u067E\u0630\u06CC\u0631 \u0645\u0646\u062A\u0642\u0644 \u0634\u062F \u2014 \u062F\u0648\u0627\u0632\u062F\u0647 \u0633\u0627\u0644 \u0632\u0648\u062F\u062A\u0631 \u0627\u0632 \u0639\u0631\u0641 \u0635\u0646\u0639\u062A."
  },
  {
    year: "\u06F2\u06F0\u06F0\u06F4",
    title: "\u06AF\u0633\u062A\u0631\u0634 \u0633\u0627\u062D\u0644 \u063A\u0631\u0628\u06CC",
    body: "\u0645\u0631\u06A9\u0632 \u062A\u0648\u0632\u06CC\u0639 \u0631\u06CC\u0646\u0648 \u0627\u0641\u062A\u062A\u0627\u062D \u0634\u062F \u0648 \u062F\u0648 \u0631\u0648\u0632 \u0627\u0632 \u0632\u0645\u0627\u0646 \u0627\u0631\u0633\u0627\u0644 \u063A\u0631\u0628 \u0622\u0645\u0631\u06CC\u06A9\u0627 \u06A9\u0645 \u06A9\u0631\u062F."
  },
  {
    year: "\u06F2\u06F0\u06F1\u06F1",
    title: "\u0628\u062E\u0634 \u0639\u0645\u0644\u06A9\u0631\u062F\u06CC",
    body: "ApexForge Performance \u062F\u0631 \u0645\u062D\u0648\u0631 \u062A\u0631\u0645\u0632 \u0648 \u062C\u0644\u0648\u0628\u0646\u062F\u06CC \u062A\u0623\u06CC\u06CC\u062F\u0634\u062F\u0647 \u0631\u0648\u06CC \u067E\u06CC\u0633\u062A \u0631\u0627\u0647\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0634\u062F."
  },
  {
    year: "\u06F2\u06F0\u06F1\u06F8",
    title: "\u0634\u0628\u06A9\u0647\u200C\u06CC \u0627\u0631\u0648\u067E\u0627",
    body: "\u0645\u0631\u0627\u06A9\u0632 \u0631\u0648\u062A\u0631\u062F\u0627\u0645 \u0648 \u0628\u0631\u0634\u0627 \u0647\u0645\u0627\u0646 \u0648\u0639\u062F\u0647\u200C\u06CC \u06CC\u06A9\u200C\u0631\u0648\u0632\u0647 \u0631\u0627 \u0628\u0647 \u06F1\u06F1 \u0628\u0627\u0632\u0627\u0631 \u0627\u0631\u0648\u067E\u0627\u06CC\u06CC \u0622\u0648\u0631\u062F\u0646\u062F."
  },
  {
    year: "\u06F2\u06F0\u06F2\u06F3",
    title: "\u06CC\u06A9 \u062F\u0641\u062A\u0631 \u0648\u0627\u062D\u062F",
    body: "\u0647\u0631 \u06F3\u06F8 \u0634\u0639\u0628\u0647 \u0631\u0648\u06CC \u06CC\u06A9 \u062F\u0641\u062A\u0631 \u0645\u0648\u062C\u0648\u062F\u06CC \u0644\u062D\u0638\u0647\u200C\u0627\u06CC \u06CC\u06A9\u0633\u0627\u0646 \u0642\u0631\u0627\u0631 \u06AF\u0631\u0641\u062A\u0646\u062F."
  }
];
const VALUES = [
  {
    title: "\u062A\u0637\u0628\u06CC\u0642 \u0645\u0647\u0645\u200C\u062A\u0631 \u0627\u0632 \u062D\u0627\u0634\u06CC\u0647\u200C\u06CC \u0633\u0648\u062F",
    body: "\u062A\u0631\u062C\u06CC\u062D \u0645\u06CC\u200C\u062F\u0647\u06CC\u0645 \u0641\u0631\u0648\u0634 \u0631\u0627 \u0627\u0632 \u062F\u0633\u062A \u0628\u062F\u0647\u06CC\u0645 \u062A\u0627 \u0642\u0637\u0639\u0647\u200C\u0627\u06CC \u0628\u0641\u0631\u0633\u062A\u06CC\u0645 \u06A9\u0647 \u062C\u0627 \u0646\u0645\u06CC\u200C\u0634\u0648\u062F. \u0641\u0647\u0631\u0633\u062A\u200C\u0647\u0627 \u062A\u0627 \u0632\u0645\u0627\u0646 \u062D\u0644 \u0627\u062E\u062A\u0644\u0627\u0641 \u0628\u0627\u0642\u06CC \u0645\u06CC\u200C\u0645\u0627\u0646\u0646\u062F\u060C \u0646\u0647 \u0628\u0639\u062F \u0627\u0632 \u0634\u06A9\u0627\u06CC\u062A \u0645\u0634\u062A\u0631\u06CC."
  },
  {
    title: "\u0645\u0648\u062C\u0648\u062F\u06CC \u0642\u0627\u0628\u0644 \u0631\u062F\u06CC\u0627\u0628\u06CC",
    body: "\u0634\u0645\u0627\u0631\u0647\u200C\u06CC \u0628\u0686 \u0631\u0648\u06CC \u06F9\u06F4\u066A \u062D\u062C\u0645 \u0648\u0631\u0648\u062F\u06CC \u062B\u0628\u062A \u0645\u06CC\u200C\u0634\u0648\u062F. \u0627\u06AF\u0631 \u0633\u0627\u0632\u0646\u062F\u0647 \u0627\u0637\u0644\u0627\u0639\u06CC\u0647 \u0628\u062F\u0647\u062F\u060C \u0645\u06CC\u200C\u062A\u0648\u0627\u0646\u06CC\u0645 \u0647\u0631 \u0648\u0627\u062D\u062F \u0641\u0631\u0648\u062E\u062A\u0647\u200C\u0634\u062F\u0647\u200C\u06CC \u0645\u0631\u062A\u0628\u0637 \u0631\u0627 \u067E\u06CC\u062F\u0627 \u06A9\u0646\u06CC\u0645."
  },
  {
    title: "\u0647\u0632\u06CC\u0646\u0647 \u0631\u0627 \u062E\u0648\u062F\u0645\u0627\u0646 \u0645\u06CC\u200C\u067E\u0631\u062F\u0627\u0632\u06CC\u0645",
    body: "\u0645\u0637\u0627\u0644\u0628\u0647\u200C\u0647\u0627\u06CC \u0636\u0645\u0627\u0646\u062A \u0648 \u062A\u0637\u0628\u06CC\u0642 \u062F\u0631 \u06F4\u06F8 \u0633\u0627\u0639\u062A \u062A\u0648\u0633\u0637 \u0622\u067E\u06A9\u0633\u200C\u0641\u0648\u0631\u062C \u062A\u0633\u0648\u06CC\u0647 \u0645\u06CC\u200C\u0634\u0648\u062F. \u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0627\u0632 \u062A\u0623\u0645\u06CC\u0646\u200C\u06A9\u0646\u0646\u062F\u0647 \u0645\u0634\u06A9\u0644 \u0645\u0627 \u0627\u0633\u062A\u060C \u0646\u0647 \u0634\u0645\u0627."
  }
];
function AboutPage() {
  const { data: stats } = useAsync(() => getSiteStats(), []);
  return <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0">
          <img
    src={managedImage("images_facility_jpg")}
    alt="فضای داخلی مرکز توزیع آپکس‌فورج"
    className="absolute inset-0 h-full w-full object-cover opacity-35"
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
            دو نفر پشت یک پیشخوان در دیترویت؛ امروز {formatNumber(stats?.parts ?? 0)} کد کالا در ۳۸ شعبه و
            چهار مرکز مرتب‌سازی. همچنان در کنترل خانواده و همچنان قطعاتی که می‌فروشیم را قبل از
            فهرست‌کردن روی خودروهای خودمان نصب می‌کنیم.
          </p>
          <dl className="mt-12 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {[
    { label: "\u0642\u0637\u0639\u0647\u200C\u06CC \u0627\u0646\u0628\u0627\u0631\u0634\u062F\u0647", value: formatNumber(stats?.parts ?? 0) },
    { label: "\u062E\u0648\u062F\u0631\u0648\u0647\u0627\u06CC \u067E\u0648\u0634\u0634\u200C\u062F\u0627\u062F\u0647", value: `${stats?.vehicles ?? 0} \u067E\u0644\u062A\u0641\u0631\u0645` },
    { label: "\u062A\u0639\u0645\u06CC\u0631\u06AF\u0627\u0647 \u062A\u0623\u0645\u06CC\u0646\u200C\u0634\u062F\u0647", value: "\u06F4\u066C\u06F1\u06F0\u06F0" },
    { label: "\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0627\u0645\u062A\u06CC\u0627\u0632", value: `${stats?.avgRating ?? 0} \u0627\u0632 \u06F5` }
  ].map((item) => <div key={item.label} className="card p-4">
                <dt className="kicker">{item.label}</dt>
                <dd className="display mt-1 text-2xl text-white">{item.value}</dd>
              </div>)}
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
            {VALUES.map((value) => <div key={value.title} className="card p-6">
                <h3 className="display text-sm text-white">{value.title}</h3>
                <p className="mt-2 text-sm leading-loose text-zinc-400">{value.body}</p>
              </div>)}
            <div className="card relative overflow-hidden sm:col-span-2">
              <div className="relative h-44">
                <img
    src={managedImage("images_cat_brakes_jpg")}
    alt="خط ترمز آپکس‌فورج"
    className="absolute inset-0 h-full w-full object-cover"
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
            {TIMELINE.map((item, index) => <li key={item.year} className="grid gap-4 sm:grid-cols-[110px_1fr] sm:gap-8">
                <div className="flex items-center gap-4 sm:block">
                  <p className="mono text-xl font-bold text-accent">{item.year}</p>
                  {index < TIMELINE.length - 1 ? <span className="hidden h-full w-px bg-white/10 sm:block sm:h-8" /> : null}
                </div>
                <div className="pb-8">
                  <p className="text-base font-semibold text-white">{item.title}</p>
                  <p className="mt-1 max-w-2xl text-sm leading-loose text-zinc-400">{item.body}</p>
                </div>
              </li>)}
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
              <span className="kicker flex items-center">۱۴ فرصت باز در ۶ مجموعه</span>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-3">
            {[
    { label: "\u062A\u06CC\u0645", value: "\u06F1\u066C\u06F2\u06F4\u06F0" },
    { label: "\u0634\u0639\u0628\u0647", value: "\u06F3\u06F8" },
    { label: "\u0645\u0631\u06A9\u0632 \u0645\u0631\u062A\u0628\u200C\u0633\u0627\u0632\u06CC", value: "\u06F4" },
    { label: "\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646 \u0633\u0627\u0628\u0642\u0647", value: "\u06F7\u066B\u06F2 \u0633\u0627\u0644" }
  ].map((row) => <div key={row.label} className="card bg-surface-2/50 p-4">
                <dt className="kicker">{row.label}</dt>
                <dd className="display mt-1 text-xl text-white">{row.value}</dd>
              </div>)}
          </dl>
        </div>
      </section>
    </div>;
}
export {
  AboutPage as default
};
