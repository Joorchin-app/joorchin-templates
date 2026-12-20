import { Link } from "react-router-dom";
import Logo from "./Logo";
import { AtSign, Clock, MapPin, Phone } from "lucide-react";
import { faNum, faThousands } from "@/lib/format";
import type { SiteConfig } from "@/lib/content";
import type { CategoryRow as Category } from "@/lib/content";

const SERVICE_LINKS = [
  { href: "/services", label: "ارسال و زنجیرهٔ سرد" },
  { href: "/services#b2b", label: "سفارش رستوران و کافه" },
  { href: "/services#bulk", label: "تخفیف تعداد و وفاداری" },
  { href: "/faq", label: "سوالات متداول" },
  { href: "/gallery", label: "گالری" },
];

export default function Footer({
  site,
  categories,
}: {
  site: SiteConfig;
  categories: Category[];
}) {
  return (
    <footer className="paper-grain relative mt-20 border-t-4 border-persimmon bg-pine text-kraft">
      <div className="overflow-hidden border-b border-kraft/15">
        <div className="mx-auto max-w-[1400px] px-4 pt-8">
          <span
            aria-hidden
            className="block select-none whitespace-nowrap text-center font-display text-[clamp(3.2rem,15vw,13rem)] leading-[0.78] text-persimmon/45"
          >
            {site.name}
          </span>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <div className="flex items-center gap-3">
            <Logo className="h-12 w-12" />
            <span className="font-display text-3xl text-white">{site.tagline}</span>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-7 text-kraft/75">
            پیشخوان آنلاین گوشت، مرغ و ماهی تازه در {site.city}. هر صبح ساعت ۶ بار
            تازه می‌رسد، هر سفارش همان روز با پیک اختصاصی تا درِ خانه می‌رسد.
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <span className="stamp stamp-dashed !text-sage-light">نماد اعتماد الکترونیکی</span>
            <span className="stamp stamp-dashed !text-sage-light">
              شناسهٔ مالیاتی {faNum(site.taxId)}
            </span>
          </div>
        </div>

        <nav>
          <h2 className="mb-4 border-b-2 border-persimmon pb-2 text-xl text-white">
            پیشخوان
          </h2>
          <ul className="grid gap-2.5 text-sm">
            <li>
              <Link to="/products" className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 text-kraft/75 hover:text-persimmon-light">
                همهٔ محصولات
              </Link>
            </li>
            {categories.map((c) => (
              <li key={c.id}>
                <Link
                  to={`/products?cat=${c.id}`}
                  className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 text-kraft/75 hover:text-persimmon-light"
                >
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav>
          <h2 className="mb-4 border-b-2 border-persimmon pb-2 text-xl text-white">
            خدمات
          </h2>
          <ul className="grid gap-2.5 text-sm">
            {SERVICE_LINKS.map((l) => (
              <li key={l.href}>
                <Link to={l.href} className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 text-kraft/75 hover:text-persimmon-light">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 border-b-2 border-persimmon pb-2 text-xl text-white">
            تماس
          </h2>
          <ul className="grid gap-3 text-sm text-kraft/80">
            <li className="flex gap-2.5">
              <MapPin size={16} className="mt-0.5 shrink-0 text-persimmon" />
              <span className="leading-6">{site.address}</span>
            </li>
            <li className="flex gap-2.5">
              <Phone size={16} className="mt-0.5 shrink-0 text-persimmon" />
              <a href={`tel:${site.phoneHref}`} className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 hover:text-persimmon-light" dir="ltr">
                {site.phone}
              </a>
            </li>
            <li className="flex gap-2.5">
              <Clock size={16} className="mt-0.5 shrink-0 text-persimmon" />
              <span className="leading-6">{site.hours}</span>
            </li>
            <li className="flex gap-2.5">
              <AtSign size={16} className="mt-0.5 shrink-0 text-persimmon" />
              <span dir="ltr">{site.instagram}</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-kraft/15">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-3 px-4 py-5 text-xs text-kraft/60 sm:flex-row">
          <p>
            © {faNum(new Date().getFullYear())} {site.name} — {site.city}. تمام حقوق
            محفوظ است.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
            <span>
              ارسال رایگان از {faThousands(site.freeShippingFrom)} {site.currency}
            </span>
            <Link to="/admin/login" className="inline-flex min-h-8 min-w-6 items-center justify-center px-1 hover:text-persimmon-light">
              ورود مدیران
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
