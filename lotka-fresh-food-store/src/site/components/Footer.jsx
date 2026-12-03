import { Link } from "@/site/lib/router";
import Logo from "./Logo";
import { MapPin, Phone, Clock, ShieldCheck, Camera, Send } from "lucide-react";
import { faNum } from "@/site/lib/format";
const COLS = [
  {
    title: "\u067E\u06CC\u0634\u062E\u0648\u0627\u0646",
    links: [
      { href: "/products", label: "\u0647\u0645\u0647\u0654 \u0645\u062D\u0635\u0648\u0644\u0627\u062A" },
      { href: "/products?cat=poultry", label: "\u0645\u0631\u063A" },
      { href: "/products?cat=meat", label: "\u06AF\u0648\u0634\u062A" },
      { href: "/products?cat=fish", label: "\u0645\u0627\u0647\u06CC \u062A\u0627\u0632\u0647" },
      { href: "/products?cat=shrimp", label: "\u0645\u06CC\u06AF\u0648" },
      { href: "/products?cat=salted", label: "\u0645\u0627\u0647\u06CC \u0634\u0648\u0631 \u0648 \u062F\u0648\u062F\u06CC" }
    ]
  },
  {
    title: "\u062E\u062F\u0645\u0627\u062A",
    links: [
      { href: "/services", label: "\u0627\u0631\u0633\u0627\u0644 \u0648 \u0632\u0646\u062C\u06CC\u0631\u0647\u0654 \u0633\u0631\u062F" },
      { href: "/services#b2b", label: "\u0633\u0641\u0627\u0631\u0634 \u0631\u0633\u062A\u0648\u0631\u0627\u0646 \u0648 \u06A9\u0627\u0641\u0647" },
      { href: "/services#bulk", label: "\u062A\u062E\u0641\u06CC\u0641 \u062A\u0639\u062F\u0627\u062F \u0648 \u0648\u0641\u0627\u062F\u0627\u0631\u06CC" },
      { href: "/faq", label: "\u0633\u0648\u0627\u0644\u0627\u062A \u0645\u062A\u062F\u0627\u0648\u0644" },
      { href: "/gallery", label: "\u06AF\u0627\u0644\u0631\u06CC" }
    ]
  }
];
function Footer() {
  return <footer className="paper-grain relative mt-20 border-t-4 border-persimmon bg-pine text-kraft">
      {
    /* واژهٔ غول‌پیکر لوتکا */
  }
      <div className="overflow-hidden border-b border-kraft/15">
        <div className="mx-auto max-w-[1400px] px-4 pt-8">
          <span className="block select-none whitespace-nowrap text-center font-display text-[clamp(4.5rem,18vw,14rem)] leading-[0.78] text-persimmon/45">
            لوتکا
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <span className="font-display text-3xl text-white">پیشخوان تازه</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-kraft/75">
            پیشخوان آنلاین گوشت، مرغ و ماهی تازه در لاهیجان. هر صبح ساعت ۶ صید و
            کشتار می‌آید، هر سفارش همان روز با پیک اختصاصی تا درِ خانه می‌رسد.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="stamp stamp-dashed !text-sage-2">نماد اعتماد الکترونیکی</span>
            <span className="stamp stamp-dashed !text-sage-2">
              شناسهٔ مالیاتی {faNum(411387654321)}
            </span>
          </div>
        </div>

        {COLS.map((col) => <nav key={col.title}>
            <h3 className="mb-4 border-b-2 border-persimmon pb-2 text-xl text-white">
              {col.title}
            </h3>
            <ul className="space-y-2.5 text-sm text-kraft/75">
              {col.links.map((l) => <li key={l.href + l.label}>
                  <Link
    href={l.href}
    className="inline-block transition-transform hover:text-persimmon hover:-translate-x-1"
  >
                    {l.label}
                  </Link>
                </li>)}
            </ul>
          </nav>)}

        <div>
          <h3 className="mb-4 border-b-2 border-persimmon pb-2 text-xl text-white">
            تماس با ما
          </h3>
          <ul className="space-y-3 text-sm text-kraft/75">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="mt-0.5 shrink-0 text-persimmon" />
              لاهیجان، خیابان طاهرخانی، روبه‌روی پارک، پلاک {faNum(14)}
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} className="shrink-0 text-persimmon" />
              <a href="tel:+981342220000" className="hover:text-persimmon">
                ۰۱۳ ۴۲۲۲ ۰۰۰۰
              </a>
            </li>
            <li className="flex items-center gap-2">
              <Clock size={16} className="shrink-0 text-persimmon" />
              هر روز {faNum(8)} صبح تا {faNum(10)} شب
            </li>
            <li className="flex items-center gap-2">
              <ShieldCheck size={16} className="shrink-0 text-persimmon" />
              بازگشت در صورت رعایت زنجیرهٔ سرد
            </li>
          </ul>
          <div className="mt-4 flex gap-2">
            <a
    href="https://instagram.com"
    aria-label="اینستاگرام"
    className="border border-kraft/30 p-2 hover:bg-kraft hover:text-pine"
  >
              <Camera size={16} />
            </a>
            <a
    href="https://t.me"
    aria-label="تلگرام"
    className="border border-kraft/30 p-2 hover:bg-kraft hover:text-pine"
  >
              <Send size={16} />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-kraft/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-2 px-4 py-4 text-[0.75rem] text-kraft/55 sm:flex-row">
          <p>© {faNum(1405)} لوتکا — تمام حقوق محفوظ است.</p>
          <p className="flex items-center gap-3">
            <Link href="/contact" className="hover:text-kraft">
              حریم خصوصی
            </Link>
            <span className="h-3 w-px bg-kraft/25" />
            <span>پرداخت امن با درگاه جورچین</span>
          </p>
        </div>
      </div>
    </footer>;
}
export {
  Footer as default
};
