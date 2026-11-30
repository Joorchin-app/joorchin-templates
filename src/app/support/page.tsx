import Link from "next/link";
import type { Metadata } from "next";
import SupportForm from "@/components/support-form";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/pricing";
import { formatMoney } from "@/lib/format";

export const metadata: Metadata = {
  title: "مرکز پشتیبانی",
  description:
    "راهنمای تطبیق، وضعیت سفارش، مرجوعی و ضمانت. کارشناسان فنی ما در یک ساعت کاری پاسخ می‌دهند.",
};

const FAQS = [
  {
    q: "از کجا بدانم قطعه روی خودروی من نصب می‌شود؟",
    a: "از جست‌وجوگر گاراژ استفاده کنید تا به پلتفرم خودتان محدود شوید و جدول تطبیق را در صفحه‌ی هر قطعه ببینید. اگر خودروی شما در فهرست باشد، یعنی با نقشه‌ی کارخانه تأیید و سپس توسط تکنسین بازبینی شده است. اگر چیزی نادرست باشد، هزینه‌ی مرجوعی را ما می‌پردازیم و جایگزین همان روز ارسال می‌شود.",
  },
  {
    q: "زمان محدودیت ثبت سفارش چیست؟",
    a: `ساعت ۱۶ به وقت محلی نزدیک‌ترین شعبه. سفارش‌های بعد از آن صبح روز بعد برداشت می‌شوند. سفارش‌های اکسپرس همیشه اول برداشت می‌شوند. ارسال رایگان بالای ${formatMoney(FREE_SHIPPING_THRESHOLD_CENTS)} است و این مقدار برای هر مرسوله محاسبه می‌شود.`,
  },
  {
    q: "مرجوعی چطور انجام می‌شود؟",
    a: "۳۶۵ روز برای قطعات نصب‌نشده در بسته‌بندی قابل فروش، با هزینه‌ی مرجوعی رایگان. قطعات نصب‌شده هم اگر عیب سازنده داشته باشند تا ۹۰ روز مرجوع می‌شوند — مطالبه‌های ضمانت در ۴۸ ساعت توسط ما تسویه می‌شود و برای مبالغ زیر ۲۰ میلیون تومان نیازی به عکس نیست.",
  },
  {
    q: "به تعمیرگاه‌ها و ناوگان‌ها هم خدمات می‌دهید؟",
    a: "بله — حدود ۶۱٪ حجم فروش ما تعاونی است. شرایط پرداخت نتی-۳۰، قیمت پله‌ای از نخستین سفارش، کارشناس حساب اختصاصی، صورتحساب یکپارچه و تحویل ون در ۱۴ کلان‌شهر. تأیید معمولاً یک روز کاری طول می‌کشد.",
  },
  {
    q: "قطعه‌ای که در کاتالوگ نیست را تأمین می‌کنید؟",
    a: "معمولاً بله. علاوه بر ده خط اصلی، حساب خرید با ۴۶ سازنده داریم. شماره شاسی یا کد قطعه‌ی کارخانه را بفرستید و در یک ساعت کاری قیمت و موجودی را اعلام می‌کنیم.",
  },
  {
    q: "جک مناسب تعمیرگاه من کدام است؟",
    a: "ظرفیت را بر اساس سنگین‌ترین محوری که بالا می‌برید انتخاب کنید، سپس حداقل ارتفاع بالارفتن را با پایین‌ترین نقطه‌ی زیر شاسی مقایسه کنید. برای کار روزانه‌ی خودروی سبک جک ۳ تا ۵ تن کافی است؛ برای ون و اتوبوس ۱۰ تا ۲۰ تن و برای کامیون کلاس ۸ جک پل ۲۵ تا ۵۰ تن. ساختار داخلی جک را در صفحه‌ی جداسازی سه‌بعدی ببینید.",
  },
  {
    q: "قطعات شما اصل است یا جایگزین؟",
    a: "هر دو، و روی هر فهرست شفاف نوشته شده: «اصل OE» در بسته‌بندی سازنده می‌آید، خطوط عملکردی با مشخصات خودمان توسط کارخانه‌های مشخص ساخته می‌شوند و اقلام بازسازی‌شده‌ی کارخانه‌ای کاملاً بازسازی و با تلورانس قطعه‌ی نو تست می‌شوند.",
  },
];

const CHANNELS = [
  {
    icon: "📞",
    title: "تلفن",
    lines: ["1-800-555-0199", "شنبه تا پنجشنبه ۷ صبح تا ۷ عصر", "جمعه ۹ صبح تا ۳ عصر"],
  },
  {
    icon: "💬",
    title: "گفت‌وگ زنده",
    lines: ["میانگین انتظار: ۴۷ ثانیه", "کارشناسان دارای گواهی فنی", "برای سؤالات تطبیق، پاسخ از انسان"],
  },
  {
    icon: "✉️",
    title: "ایمیل",
    lines: ["support@apexforge.example", "پاسخ در کمتر از یک ساعت", "امکان پیوست تصویر و فایل"],
  },
];

export default function SupportPage() {
  return (
    <div className="pb-20">
      <section className="relative overflow-hidden border-b border-white/10 bg-surface/30">
        <div className="absolute inset-0 grid-lines opacity-30" />
        <div className="shell relative py-12 lg:py-16">
          <p className="eyebrow">مرکز پشتیبانی</p>
          <h1 className="display mt-2 text-3xl text-white sm:text-5xl">
            اینجا واقعاً مکانیک‌ها پاسخ می‌دهند
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-loose text-zinc-400">
            هر کارشناس روی این میز، سابقه‌ی کار فنی دارد. سؤال تطبیق با پشتوانه‌ی نقشه‌ها پاسخ
            می‌گیرد، نه با یک متن آماده.
          </p>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {CHANNELS.map((channel) => (
              <div key={channel.title} className="card p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-surface-3 text-xl">
                  {channel.icon}
                </span>
                <h2 className="display mt-4 text-sm text-white">{channel.title}</h2>
                <ul className="mt-2 space-y-1 text-sm leading-loose text-zinc-400">
                  {channel.lines.map((line) => (
                    <li key={line} dir="auto">
                      {line}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="shell grid gap-8 py-12 lg:grid-cols-[1.1fr_1fr] lg:py-16">
        <div>
          <h2 className="display text-2xl text-white sm:text-3xl">پیام بفرستید</h2>
          <p className="mt-3 text-sm leading-loose text-zinc-400">
            درخواست شما مستقیماً روی میز بخش مربوط می‌افتد — تطبیق، لجستیک، ضمانت یا حساب تعاونی.
          </p>
          <div className="mt-6">
            <SupportForm />
          </div>
        </div>

        <div>
          <h2 className="display text-2xl text-white sm:text-3xl">پرسش‌های پرتکرار</h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((faq) => (
              <details key={faq.q} className="card group px-5 py-4 [&_summary]:cursor-pointer">
                <summary className="flex items-center justify-between gap-4 text-sm font-semibold text-white marker:content-none">
                  {faq.q}
                  <span className="text-accent transition group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-sm leading-loose text-zinc-400">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section id="returns" className="shell">
        <div className="panel grid gap-6 p-8 lg:grid-cols-3 lg:p-10">
          {[
            {
              title: "مرجوعی ۳۶۵ روزه",
              body: "نصب‌نشده، قابل فروش، هزینه‌ی مرجوعی با ما. از صفحه‌ی سفارش شروع کنید — نیازی به تماس تلفنی نیست.",
            },
            {
              title: "ضمانت در ۴۸ ساعت",
              body: "قطعات معیوب تا دو روز کاری پس از ثبت مطالبه جایگزین یا بازپرداخت می‌شوند.",
            },
            {
              title: "تضمین تطبیق",
              body: "اگر تطبیق تأییدشده نادرست از آب درآمد، هزینه‌ی رفت‌وبرگشت را می‌پردازیم و حق‌الزحمه‌ی نصب هم پرداخت می‌شود.",
            },
          ].map((item) => (
            <div key={item.title}>
              <h3 className="display text-sm text-white">{item.title}</h3>
              <p className="mt-2 text-sm leading-loose text-zinc-400">{item.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="trade" className="shell mt-12">
        <div className="card relative overflow-hidden p-8 lg:p-12">
          <div className="absolute inset-0 radial-glow opacity-60" />
          <div className="relative grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-center">
            <div>
              <p className="eyebrow">حساب تعاونی</p>
              <h2 className="display mt-3 text-2xl text-white sm:text-4xl">
                نتی-۳۰، قیمت پله‌ای، کارشناس حساب اختصاصی
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-loose text-zinc-400">
                ۴٬۱۰۰ تعمیرگاه همین حالا این‌طوری خرید می‌کنند. پله‌های قیمت پس از تأیید، به‌طور
                خودکار در پرداخت اعمال می‌شوند و صورتحساب یکپارچه‌ی قابل استناد هفتگی ارسال می‌شود.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="#contact" className="btn-primary px-7 py-4">
                  درخواست حساب تعاونی
                </Link>
                <Link href="/brands" className="btn-dark px-7 py-4">
                  دیدن خطوط موجود
                </Link>
              </div>
            </div>
            <dl className="card bg-surface-2/60 p-6 text-sm">
              {[
                { label: "پله‌ی ۱ (خرید ماهانه بیش از ۱۵ میلیون تومان)", value: "۸٪ تخفیف" },
                { label: "پله‌ی ۲ (خرید ماهانه بیش از ۶۰ میلیون تومان)", value: "۱۴٪ تخفیف" },
                { label: "پله‌ی ۳ (خرید ماهانه بیش از ۲۰۰ میلیون تومان)", value: "۲۱٪ تخفیف" },
                { label: "تحویل با ون", value: "۱۴ کلان‌شهر" },
                { label: "زمان تأیید", value: "حدود ۱ روز کاری" },
              ].map((row) => (
                <div key={row.label} className="flex items-center justify-between gap-3 py-2">
                  <dt className="text-zinc-400">{row.label}</dt>
                  <dd className="mono font-bold text-white">{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
