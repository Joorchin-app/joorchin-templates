import { Link } from "react-router-dom";
import { ArrowLeft, Mail, MapPin, Phone, ShieldCheck, Send } from "lucide-react";
import { BRANDS } from "@/data/catalog";
import { ROUTES } from "@/lib/nav";
import { useShop } from "@/store/shop";
import { Logo } from "./glyphs";
import { Marquee } from "./ui";

const LINKS: { title: string; items: { label: string; to: string }[] }[] = [
  {
    title: "دسترسی سریع",
    items: [
      { label: "صفحه اصلی", to: ROUTES.home },
      { label: "کاتالوگ محصولات", to: ROUTES.products },
      { label: "پکیج‌های دوربین مداربسته", to: ROUTES.packages },
      { label: "راهکارهای نظارتی", to: ROUTES.solutions },
      { label: "مجله آموزشی ایمن", to: ROUTES.blog },
    ],
  },
  {
    title: "خدمات و پشتیبانی",
    items: [
      { label: "شرایط گارانتی ۳۶ ماهه", to: ROUTES.process },
      { label: "تعرفه نصب و اجرای پروژه", to: ROUTES.process },
      { label: "شرایط ارسال به سراسر کشور", to: ROUTES.consultation },
      { label: "سوالات متداول مشتریان", to: `${ROUTES.consultation}#faq` },
      { label: "لیست قیمت همکاران", to: ROUTES.consultation },
    ],
  },
];

export default function Footer() {
  const { pushToast } = useShop();
  return (
    <footer className="border-t-4 border-brand-yellow bg-brand-graphite text-gray-300">
      <div className="border-b border-white/10 py-5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="mb-4 text-center font-mono text-[10px] tracking-[0.24em] text-brand-steel uppercase" dir="ltr">
            SUPPLY PARTNERS · ORIGINAL HARDWARE
          </p>
          <Marquee items={BRANDS} className="text-brand-steel" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <div className="group flex items-center gap-3">
              <Logo size={40} tone="surface" />
              <div>
                <div className="text-lg font-black text-white">ایمن صنعت</div>
                <div className="text-[11px] text-gray-400">سیستم‌های حفاظتی و نظارتی</div>
              </div>
            </div>
            <p className="text-xs leading-6 text-gray-400">
              تخصصی‌ترین مرجع تامین، طراحی و اجرای سیستم‌های دوربین مداربسته و نظارت تصویری با تضمین اصالت کالا و ۳۶ ماه
              گارانتی تعویض طلایی در سراسر ایران.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                const input = e.currentTarget.elements.namedItem("news") as HTMLInputElement;
                if (!input.value.includes("@")) {
                  pushToast("برای عضویت در خبرنامه، ایمیل معتبر وارد کنید.", "warn");
                  return;
                }
                pushToast("عضویت شما در خبرنامه فنی ایمن صنعت ثبت شد.", "success");
                input.value = "";
              }}
              className="flex items-center gap-2 rounded-xl border border-white/10 bg-brand-surface p-1.5"
            >
              <input
                name="news"
                type="email"
                aria-label="ایمیل برای عضویت در خبرنامه"
                dir="ltr"
                placeholder="your@email.com"
                className="min-h-[44px] w-full bg-transparent px-2.5 py-1.5 text-left text-base text-white placeholder:text-gray-400 focus:outline-none sm:min-h-[36px] sm:text-sm"
              />
              <button
                type="submit"
                aria-label="عضویت در خبرنامه"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-brand-yellow text-brand-graphite transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.95] sm:h-9 sm:w-9"
              >
                <Send aria-hidden="true" className="h-4 w-4" />
              </button>
            </form>
          </div>

          {LINKS.map((col) => (
            <div key={col.title}>
              <h4 className="mb-4 text-sm font-bold text-white">{col.title}</h4>
              <ul className="space-y-2.5 text-xs">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <Link to={item.to} className="group flex items-center gap-2 transition-colors hover:text-brand-yellow">
                      <ArrowLeft className="h-3 w-3 text-brand-steel transition-transform group-hover:-translate-x-0.5 group-hover:text-brand-yellow" />
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div>
            <h4 className="mb-4 text-sm font-bold text-white">اطلاعات تماس و نمادها</h4>
            <ul className="space-y-2.5 text-xs text-gray-400">
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-yellow" />
                تهران، خیابان جمهوری، مجتمع تجهیزات امنیتی، واحد ۴۰۲
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-3.5 w-3.5 shrink-0 text-brand-yellow" />
                تلفن: <span dir="ltr" className="font-semibold text-white">۰۲۱-۸۸۸۸۸۸۸۸</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-3.5 w-3.5 shrink-0 text-brand-yellow" />
                ایمیل: <span dir="ltr" className="text-white">info@imensanat.ir</span>
              </li>
            </ul>
            <div className="mt-4 flex items-center gap-3">
              {[
                { t: "اینماد", s: "نماد اعتماد" },
                { t: "ساماندهی", s: "تایید رسمی" },
                { t: "اتحادیه", s: "عضویت رسمی" },
              ].map((seal) => (
                <div
                  key={seal.t}
                  className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-xl bg-white/95 p-1.5 text-center text-brand-graphite shadow transition-transform hover:-translate-y-1"
                >
                  <ShieldCheck className="h-4 w-4 text-brand-yellow-hover" />
                  <span className="mt-0.5 text-[10px] font-black">{seal.t}</span>
                  <span className="text-[9px] text-brand-steel">{seal.s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 pt-4 pb-[calc(7.5rem+env(safe-area-inset-bottom,0px))] text-center text-xs text-gray-400 sm:pb-4">
        © ۱۴۰۵ تمامی حقوق مادی و معنوی برای <strong className="text-white">ایمن صنعت</strong> محفوظ است.
      </div>
    </footer>
  );
}
