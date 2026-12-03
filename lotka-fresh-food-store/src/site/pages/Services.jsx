import { Link } from "@/site/lib/router";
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
  Utensils
} from "lucide-react";
import { faNum } from "@/site/lib/format";
import Reveal from "@/site/components/Reveal";
import PageHero from "@/site/components/PageHero";
const STEPS = [
  { t: "\u0633\u0641\u0627\u0631\u0634 \u0634\u0645\u0627", d: "\u062A\u0627 \u0633\u0627\u0639\u062A \u06F1\u06F8 \u0647\u0645\u0627\u0646 \u0631\u0648\u0632 \u062B\u0628\u062A \u0634\u0648\u062F\u060C \u0647\u0645\u0627\u0646 \u0631\u0648\u0632 \u0627\u0631\u0633\u0627\u0644 \u0645\u06CC\u200C\u0634\u0648\u062F." },
  { t: "\u0648\u0632\u0646 \u0648 \u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC", d: "\u062A\u0648\u0632\u06CC\u0646 \u062C\u0644\u0648\u06CC \u062F\u0648\u0631\u0628\u06CC\u0646\u060C \u06A9\u0627\u063A\u0630 \u06A9\u0631\u0627\u0641\u062A \u0648 \u0628\u0633\u062A\u0647\u0654 \u0639\u0627\u06CC\u0642 \u0633\u0631\u062F." },
  { t: "\u06A9\u0646\u062A\u0631\u0644 \u06A9\u06CC\u0641\u06CC\u062A", d: "\u0686\u0634\u0645\u060C \u0628\u0648 \u0648 \u062F\u0645\u0627\u06CC \u0645\u062D\u0635\u0648\u0644 \u067E\u06CC\u0634 \u0627\u0632 \u062E\u0631\u0648\u062C \u0686\u06A9 \u0645\u06CC\u200C\u0634\u0648\u062F." },
  { t: "\u067E\u06CC\u06A9 \u0627\u062E\u062A\u0635\u0627\u0635\u06CC", d: "\u0645\u0648\u062A\u0648\u0631 \u0644\u0648\u062A\u06A9\u0627 \u0628\u0627 \u06A9\u0648\u0644\u0647\u0654 \u06CC\u062E\u060C \u062A\u0627 \u062F\u0631\u0650 \u062E\u0627\u0646\u0647 \u0628\u062F\u0648\u0646 \u0648\u0627\u0633\u0637\u0647." }
];
const TIERS = [
  { from: "\u0633\u0641\u0627\u0631\u0634 \u062A\u0627 \u06F2\u066C\u06F5\u06F0\u06F0\u066C\u06F0\u06F0\u06F0 \u062A\u0648\u0645\u0627\u0646", off: "\u06F0\u066A", note: "\u0642\u06CC\u0645\u062A \u0639\u0627\u062F\u06CC \u0631\u0648\u0632" },
  { from: "\u0628\u0627\u0644\u0627\u06CC \u06F2\u066C\u06F5\u06F0\u06F0\u066C\u06F0\u06F0\u06F0 \u062A\u0648\u0645\u0627\u0646", off: "\u06F7\u066A", note: "\u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u0641\u0627\u06A9\u062A\u0648\u0631" },
  { from: "\u0628\u0627\u0644\u0627\u06CC \u06F5\u066C\u06F0\u06F0\u06F0\u066C\u06F0\u06F0\u06F0 \u062A\u0648\u0645\u0627\u0646", off: "\u06F1\u06F2\u066A", note: "\u062E\u0648\u062F\u06A9\u0627\u0631 \u062F\u0631 \u0641\u0627\u06A9\u062A\u0648\u0631" },
  { from: "\u0633\u0641\u0627\u0631\u0634 \u0647\u0641\u062A\u06AF\u06CC \u0631\u0633\u062A\u0648\u0631\u0627\u0646", off: "\u062A\u0648\u0627\u0641\u0642\u06CC", note: "\u062D\u0633\u0627\u0628 B2B \u0644\u0648\u062A\u06A9\u0627" },
  { from: "\u0645\u0634\u062A\u0631\u06CC \u062B\u0627\u0628\u062A \u0645\u0627\u0647\u0627\u0646\u0647", off: "\u06F5\u066A + \u0627\u0645\u062A\u06CC\u0627\u0632", note: "\u0628\u0627\u0634\u06AF\u0627\u0647 \u0645\u0634\u062A\u0631\u06CC\u0627\u0646 \u0644\u0648\u062A\u06A9\u0627" }
];
const ZONES = [
  "\u0644\u0627\u0647\u06CC\u062C\u0627\u0646",
  "\u0627\u062D\u0645\u062F\u0633\u0631\u06AF\u0631\u0627\u0628",
  "\u0631\u0648\u062F\u0633\u0631",
  "\u0633\u06CC\u0627\u0647\u06A9\u0644",
  "\u0644\u0646\u06AF\u0631\u0648\u062F",
  "\u06A9\u0648\u0686\u0635\u0641\u0647\u0627\u0646",
  "\u0632\u06CC\u0628\u0627\u06A9\u0646\u0627\u0631",
  "\u06AF\u0644\u0634\u0646"
];
function ServicesPage() {
  return <div>
      <PageHero
    eyebrow="خدمات لوتکا"
    title={<>
            از تختهٔ برش تا{" "}
            <span className="outline-fire">آشپزخانهٔ شما</span>
          </>}
    lead="لوتکا فقط فروشنده نیست؛ زنجیرهٔ سرد، توزین دقیق، فاکتور رسمی و پیک اختصاصی را خودمان مدیریت می‌کنیم تا تازگی از لحظهٔ صید تا سفره حفظ شود."
  />

      {
    /* مسیر سفارش */
  }
      <section className="mx-auto max-w-[1400px] px-4 py-14">
        <h2 className="mb-8 text-4xl text-pine">مسیر سفارش شما</h2>
        <ol className="grid gap-4 md:grid-cols-4">
          {STEPS.map((s, i) => <Reveal key={s.t} delay={i * 0.08}>
              <li className="card-counter h-full p-5">
                <span className="font-display text-5xl text-persimmon/80 tabular-nums">
                  {faNum(i + 1)}
                </span>
                <h3 className="mt-2 text-2xl text-pine">{s.t}</h3>
                <p className="mt-1.5 text-[0.84rem] leading-7 text-ink/65">{s.d}</p>
              </li>
            </Reveal>)}
        </ol>
      </section>

      {
    /* B2B */
  }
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
    { i: Utensils, t: "\u0644\u06CC\u0633\u062A \u0647\u0641\u062A\u06AF\u06CC \u062B\u0627\u0628\u062A" },
    { i: FileText, t: "\u0641\u0627\u06A9\u062A\u0648\u0631 \u0631\u0633\u0645\u06CC \u0648 \u0645\u0627\u0644\u06CC\u0627\u062A\u06CC" },
    { i: Truck, t: "\u062A\u062D\u0648\u06CC\u0644 \u0633\u0627\u0639\u062A\u06CC \u067E\u06CC\u0634 \u0627\u0632 \u0628\u0627\u0632 \u0634\u062F\u0646" },
    { i: BadgePercent, t: "\u0642\u06CC\u0645\u062A \u0639\u0645\u062F\u0647\u0654 \u062A\u0648\u0627\u0641\u0642\u06CC" }
  ].map(({ i: Icon, t }) => <li key={t} className="flex items-center gap-2 text-kraft/85">
                  <Icon size={16} className="text-persimmon" />
                  {t}
                </li>)}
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
    ["\u0648\u0632\u0646 \u062F\u0642\u06CC\u0642", "\u0628\u062F\u0648\u0646 \u0622\u0628\u200C\u0627\u0646\u062F\u0627\u0632\u06CC \u0648 \u0628\u062F\u0648\u0646 \u067E\u0631\u06A9\u0631\u062F\u0646 \u0628\u0633\u062A\u0647"],
    ["\u062F\u0645\u0627\u06CC \u06A9\u0646\u062A\u0631\u0644\u200C\u0634\u062F\u0647", "\u06AF\u0632\u0627\u0631\u0634 \u062F\u0645\u0627 \u0628\u0627 \u0647\u0631 \u0633\u0641\u0627\u0631\u0634 \u0628\u0627\u0644\u0627\u06CC \u06F1\u06F0 \u06A9\u06CC\u0644\u0648"],
    ["\u0628\u0633\u062A\u0647\u200C\u0628\u0646\u062F\u06CC \u062C\u062F\u0627", "\u0647\u0631 \u0622\u06CC\u062A\u0645 \u0628\u0631\u0627\u06CC \u0647\u0631 \u0638\u0631\u0641\u060C \u0628\u0631\u0686\u0633\u0628\u200C\u062E\u0648\u0631\u062F\u0647"],
    ["\u062C\u0627\u06CC\u06AF\u0632\u06CC\u0646 \u0641\u0648\u0631\u06CC", "\u0627\u06AF\u0631 \u0635\u06CC\u062F \u0631\u0648\u0632 \u062A\u0645\u0627\u0645 \u0634\u062F\u060C \u0647\u0645\u0627\u0647\u0646\u06AF\u06CC \u0642\u0628\u0644 \u0627\u0632 \u0627\u0631\u0633\u0627\u0644"]
  ].map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-kraft/15 pb-2">
                  <dt className="font-bold text-kraft">{k}</dt>
                  <dd className="text-left text-kraft/70">{v}</dd>
                </div>)}
            </dl>
          </div>
        </div>
      </section>

      {
    /* تخفیف‌ها */
  }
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
              {TIERS.map((t, i) => <tr key={t.from} className={i % 2 ? "bg-kraft-2/50" : ""}>
                  <td className="border-t border-pine/20 px-4 py-3 font-semibold">{t.from}</td>
                  <td className="border-t border-pine/20 px-4 py-3 font-black text-persimmon-600 tabular-nums">
                    {t.off}
                  </td>
                  <td className="border-t border-pine/20 px-4 py-3 text-ink/65">{t.note}</td>
                </tr>)}
            </tbody>
          </table>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {[
    {
      i: CreditCard,
      t: "\u067E\u0631\u062F\u0627\u062E\u062A \u0622\u0646\u0644\u0627\u06CC\u0646",
      d: "\u062F\u0631\u06AF\u0627\u0647 \u062C\u0648\u0631\u0686\u06CC\u0646\u060C \u0628\u0627\u0632\u06AF\u0634\u062A \u062E\u0648\u062F\u06A9\u0627\u0631 \u0628\u0647 \u0635\u0641\u062D\u0647\u0654 \u0633\u0641\u0627\u0631\u0634 \u0648 \u062A\u0623\u06CC\u06CC\u062F \u0644\u062D\u0638\u0647\u200C\u0627\u06CC."
    },
    {
      i: Banknote,
      t: "\u067E\u0631\u062F\u0627\u062E\u062A \u062F\u0631 \u0645\u062D\u0644",
      d: `\u0646\u0642\u062F \u06CC\u0627 \u06A9\u0627\u0631\u062A\u062E\u0648\u0627\u0646 \u0647\u0646\u06AF\u0627\u0645 \u062A\u062D\u0648\u06CC\u0644\u061B \u0628\u0631\u0627\u06CC \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627\u06CC \u0632\u06CC\u0631 ${faNum(3e6)} \u062A\u0648\u0645\u0627\u0646.`
    },
    {
      i: RefreshCcw,
      t: "\u0628\u0627\u0632\u06AF\u0634\u062A \u06A9\u0627\u0644\u0627",
      d: "\u062F\u0631 \u0635\u0648\u0631\u062A \u0646\u06AF\u0647\u062F\u0627\u0631\u06CC \u062F\u0631\u0633\u062A \u0648 \u0631\u0639\u0627\u06CC\u062A \u0632\u0646\u062C\u06CC\u0631\u0647\u0654 \u0633\u0631\u062F\u060C \u062A\u0627 \u06F2\u06F4 \u0633\u0627\u0639\u062A \u067E\u0633 \u0627\u0632 \u062A\u062D\u0648\u06CC\u0644."
    }
  ].map(({ i: Icon, t, d }) => <div key={t} className="card-counter p-5">
              <Icon size={22} className="text-pine" />
              <h3 className="mt-3 text-2xl text-pine">{t}</h3>
              <p className="mt-1.5 text-[0.84rem] leading-7 text-ink/65">{d}</p>
            </div>)}
        </div>
      </section>

      {
    /* پوشش ارسال */
  }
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
            {ZONES.map((z) => <li
    key={z}
    className="flex items-center gap-1.5 border border-kraft/40 bg-pine/30 px-3 py-1.5 text-sm font-semibold"
  >
                <MapPin size={14} className="text-persimmon" />
                {z}
              </li>)}
          </ul>

          <div className="mt-8 grid gap-4 border-t border-kraft/25 pt-6 text-sm sm:grid-cols-3">
            <p>
              <b className="text-white">ارسال رایگان:</b> سفارش‌های بالای{" "}
              {faNum(2e6)} تومان در سطح شهر.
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
    </div>;
}
export {
  ServicesPage as default
};
