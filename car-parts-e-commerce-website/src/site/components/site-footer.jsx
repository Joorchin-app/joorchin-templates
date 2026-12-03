import { Link } from "@/site/lib/router";
import NewsletterForm from "@/site/components/newsletter-form";
const COLUMNS = [
  {
    title: "\u062E\u0631\u06CC\u062F",
    links: [
      { href: "/catalog", label: "\u0647\u0645\u0647\u200C\u06CC \u0642\u0637\u0639\u0627\u062A" },
      { href: "/jacks", label: "\u062C\u06A9\u200C\u0647\u0627\u06CC \u062A\u0639\u0645\u06CC\u0631\u06AF\u0627\u0647\u06CC (\u06F3 \u062A\u0627 \u06F5\u06F0 \u062A\u0646)" },
      { href: "/jacks/anatomy", label: "\u062C\u062F\u0627\u0633\u0627\u0632\u06CC \u0633\u0647\u200C\u0628\u0639\u062F\u06CC \u062C\u06A9" },
      { href: "/catalog?category=brakes", label: "\u062A\u0631\u0645\u0632 \u0648 \u062F\u06CC\u0633\u06A9" },
      { href: "/catalog?category=suspension", label: "\u062C\u0644\u0648\u0628\u0646\u062F\u06CC \u0648 \u0641\u0631\u0645\u0627\u0646" },
      { href: "/catalog?category=engine", label: "\u0645\u0648\u062A\u0648\u0631 \u0648 \u0627\u0646\u062A\u0642\u0627\u0644 \u0642\u062F\u0631\u062A" },
      { href: "/catalog?condition=oem", label: "\u0642\u0637\u0639\u0627\u062A \u0627\u0635\u0644 (OE)" },
      { href: "/deals", label: "\u062A\u062E\u0641\u06CC\u0641\u200C\u0647\u0627\u06CC \u0647\u0641\u062A\u06AF\u06CC" }
    ]
  },
  {
    title: "\u0634\u0631\u06A9\u062A",
    links: [
      { href: "/about", label: "\u062F\u0631\u0628\u0627\u0631\u0647\u200C\u06CC \u0622\u067E\u06A9\u0633\u200C\u0641\u0648\u0631\u062C" },
      { href: "/brands", label: "\u0628\u0631\u0646\u062F\u0647\u0627\u06CC \u0645\u0627" },
      { href: "/about#network", label: "\u0634\u0628\u06A9\u0647\u200C\u06CC \u062A\u0648\u0632\u06CC\u0639" },
      { href: "/about#careers", label: "\u0641\u0631\u0635\u062A\u200C\u0647\u0627\u06CC \u0634\u063A\u0644\u06CC" },
      { href: "/support#trade", label: "\u062D\u0633\u0627\u0628 \u062A\u0639\u0627\u0648\u0646\u06CC" }
    ]
  },
  {
    title: "\u0631\u0627\u0647\u0646\u0645\u0627",
    links: [
      { href: "/support", label: "\u0645\u0631\u06A9\u0632 \u067E\u0634\u062A\u06CC\u0628\u0627\u0646\u06CC" },
      { href: "/track", label: "\u067E\u06CC\u06AF\u06CC\u0631\u06CC \u0633\u0641\u0627\u0631\u0634" },
      { href: "/garage", label: "\u062C\u0633\u062A\u200C\u0648\u062C\u0648\u06AF\u0631 \u062A\u0637\u0628\u06CC\u0642" },
      { href: "/support#returns", label: "\u0645\u0631\u062C\u0648\u0639\u06CC \u0648 \u0636\u0645\u0627\u0646\u062A" },
      { href: "/support#contact", label: "\u062A\u0645\u0627\u0633 \u0628\u0627 \u0645\u0627" }
    ]
  }
];
function SiteFooter() {
  return <footer className="mt-24 border-t border-white/10 bg-surface/40">
      <div className="shell grid gap-12 py-16 lg:grid-cols-[1.4fr_2fr]">
        <div>
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#b81f16]">
              <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none">
                <path
    d="M12 3l3.2 5.4 6.1 1.3-4.3 4.5.9 6.2L12 17.8 6.1 20.4l.9-6.2L2.7 9.7l6.1-1.3L12 3z"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinejoin="round"
  />
              </svg>
            </span>
            <span className="display text-lg text-white">آپکس‌فورج</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-loose text-zinc-400">
            از بزرگ‌ترین پخش‌کنندگان مستقل قطعات خودرو در آمریکای شمالی و اروپا. ۱۴۲٬۰۰۰ کد کالا،
            ۳۸ شعبه‌ی توزیع و پایگاه‌داده‌ی تطبیق با پوشش ۳۳ پلتفرم از سال ۲۰۱۳ به بعد.
          </p>
          <div className="mt-6 max-w-md">
            <p className="label">قیمت تعاونی، هر سه‌شنبه</p>
            <NewsletterForm source="footer" />
          </div>
          <div className="mt-6 flex gap-3">
            {["\u{1D54F}", "in", "ig", "yt"].map((icon) => <span
    key={icon}
    className="code flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-zinc-400 ring-1 ring-white/10"
  >
                {icon}
              </span>)}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {COLUMNS.map((column) => <div key={column.title}>
              <p className="label">{column.title}</p>
              <ul className="space-y-2.5">
                {column.links.map((link) => <li key={link.href + link.label}>
                    <Link href={link.href} className="link-quiet text-sm">
                      {link.label}
                    </Link>
                  </li>)}
              </ul>
            </div>)}
        </div>
      </div>

      <div className="shell flex flex-col gap-4 border-t border-white/5 py-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {(/* @__PURE__ */ new Date()).getFullYear()} گروه قطعات آپکس‌فورج. تمام حقوق محفوظ است.</p>
        <div className="flex flex-wrap gap-4">
          <span>شرایط فروش</span>
          <span>حریم خصوصی</span>
          <span>سیاست ضمانت</span>
          <span className="text-mint">دارای گواهی ISO 9001 و QS 9000</span>
        </div>
      </div>
    </footer>;
}
export {
  SiteFooter as default
};
