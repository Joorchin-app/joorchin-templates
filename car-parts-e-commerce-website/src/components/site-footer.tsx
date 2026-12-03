import { Link } from "@/lib/router";
import NewsletterForm from "@/components/newsletter-form";

const COLUMNS = [
  {
    title: "خرید",
    links: [
      { href: "/catalog", label: "همه‌ی قطعات" },
      { href: "/jacks", label: "جک‌های تعمیرگاهی (۳ تا ۵۰ تن)" },
      { href: "/jacks/anatomy", label: "جداسازی سه‌بعدی جک" },
      { href: "/catalog?category=brakes", label: "ترمز و دیسک" },
      { href: "/catalog?category=suspension", label: "جلوبندی و فرمان" },
      { href: "/catalog?category=engine", label: "موتور و انتقال قدرت" },
      { href: "/catalog?condition=oem", label: "قطعات اصل (OE)" },
      { href: "/deals", label: "تخفیف‌های هفتگی" },
    ],
  },
  {
    title: "شرکت",
    links: [
      { href: "/about", label: "درباره‌ی آپکس‌فورج" },
      { href: "/brands", label: "برندهای ما" },
      { href: "/about#network", label: "شبکه‌ی توزیع" },
      { href: "/about#careers", label: "فرصت‌های شغلی" },
      { href: "/support#trade", label: "حساب تعاونی" },
    ],
  },
  {
    title: "راهنما",
    links: [
      { href: "/support", label: "مرکز پشتیبانی" },
      { href: "/track", label: "پیگیری سفارش" },
      { href: "/garage", label: "جست‌وجوگر تطبیق" },
      { href: "/support#returns", label: "مرجوعی و ضمانت" },
      { href: "/support#contact", label: "تماس با ما" },
    ],
  },
];

export default function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-white/10 bg-surface/40">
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
            {["𝕏", "in", "ig", "yt"].map((icon) => (
              <span
                key={icon}
                className="code flex h-9 w-9 items-center justify-center rounded-full bg-surface-2 text-xs font-semibold text-zinc-400 ring-1 ring-white/10"
              >
                {icon}
              </span>
            ))}
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-3">
          {COLUMNS.map((column) => (
            <div key={column.title}>
              <p className="label">{column.title}</p>
              <ul className="space-y-2.5">
                {column.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link href={link.href} className="link-quiet text-sm">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="shell flex flex-col gap-4 border-t border-white/5 py-6 text-[11px] text-zinc-500 sm:flex-row sm:items-center sm:justify-between">
        <p>© {new Date().getFullYear()} گروه قطعات آپکس‌فورج. تمام حقوق محفوظ است.</p>
        <div className="flex flex-wrap gap-4">
          <span>شرایط فروش</span>
          <span>حریم خصوصی</span>
          <span>سیاست ضمانت</span>
          <span className="text-mint">دارای گواهی ISO 9001 و QS 9000</span>
        </div>
      </div>
    </footer>
  );
}
