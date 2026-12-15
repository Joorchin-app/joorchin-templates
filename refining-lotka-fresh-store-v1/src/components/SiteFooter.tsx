"use client";

import Link from "next/link";
import { Logo } from "@/components/Logo";
import { useSettings } from "@/lib/useSettings";

export function SiteFooter() {
  const { general, ui } = useSettings();

  return (
    <footer className="mt-24 border-t border-line bg-paper">
      <div className="mx-auto w-full max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-ink-soft">
              {general.tagline ?? "تازه از دل خزر"} — صید شب خزر، مرغ بومی رودسر و گوشت
              دامداری رودبار؛ روی یخ، هر روزِ صبح.
            </p>
            {ui.ticker ? (
              <p className="mt-4 font-heading text-xs tracking-widest text-crest">{ui.ticker}</p>
            ) : null}
          </div>

          <nav aria-label="پیوندهای پاورقی">
            <h2 className="rule-label eyebrow text-ink">پیوندها</h2>
            <ul className="mt-4 space-y-2 text-sm">
              {[
                { href: "/products", label: "همهٔ محصولات" },
                { href: "/products?category=fish", label: "ماهی و میگو" },
                { href: "/#about", label: "دربارهٔ لوتکا" },
                { href: "/faq", label: "پرسش‌های پرتکرار" },
                { href: "/contact", label: "تماس و سفارش" },
                { href: "/admin", label: "مدیریت فروشگاه" },
              ].map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="text-ink-soft transition hover:text-deep hover:underline hover:underline-offset-4"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="rule-label eyebrow text-ink">فروشگاه</h2>
            <address className="mt-4 space-y-2 text-sm not-italic text-ink-soft">
              <p>{general.address ?? "لاهیجان، خیابان شهید بهشتی"}</p>
              <p className="num">{general.hours ?? "هر روز ۶ صبح تا ۲۱ شب"}</p>
              {general.phone ? (
                <p>
                  <a href={`tel:${general.phone}`} className="transition hover:text-deep">
                    تلفن: <span className="num">{general.phone}</span>
                  </a>
                </p>
              ) : null}
              {general.mobile ? (
                <p>
                  <a href={`tel:${general.mobile}`} className="transition hover:text-deep">
                    سفارش: <span className="num">{general.mobile}</span>
                  </a>
                </p>
              ) : null}
            </address>
          </div>

          <div>
            <h2 className="rule-label eyebrow text-ink">ارتباط</h2>
            <ul className="mt-4 space-y-2 text-sm text-ink-soft">
              {general.email ? (
                <li>
                  <a href={`mailto:${general.email}`} className="transition hover:text-deep">
                    {general.email}
                  </a>
                </li>
              ) : null}
              {general.instagram ? (
                <li>
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-deep"
                  >
                    اینستاگرام {general.instagram}
                  </a>
                </li>
              ) : null}
              {general.telegram ? (
                <li>
                  <a
                    href="https://t.me"
                    target="_blank"
                    rel="noreferrer"
                    className="transition hover:text-deep"
                  >
                    تلگرام {general.telegram}
                  </a>
                </li>
              ) : null}
            </ul>
            <Link
              href="/contact"
              className="mt-5 inline-block rounded-full border border-deep px-5 py-2.5 text-sm font-bold text-deep transition hover:bg-deep hover:text-ice"
            >
              ثبت سفارش تلفنی
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-6 text-xs text-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <p className="num">
            © {new Date().getFullYear()} لوتکا — همهٔ حقوق محفوظ است. لاهیجان، گیلان.
          </p>
          <p>پرداخت در محل و آنلاین · ارسال روی یخ</p>
        </div>
      </div>
    </footer>
  );
}
