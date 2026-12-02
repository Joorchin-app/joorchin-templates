"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { Menu, ShoppingBasket, User, X, Snowflake, Phone } from "lucide-react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import { faNum } from "@/lib/format";

const NAV = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/services", label: "خدمات" },
  { href: "/gallery", label: "گالری" },
  { href: "/faq", label: "سوالات" },
  { href: "/contact", label: "تماس" },
];

export default function Header() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [user, setUser] = useState<{ fullName?: string | null; phone: string } | null>(null);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    setMenu(false);
  }, [pathname]);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => setUser(d?.user ?? null))
      .catch(() => undefined);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-40">
      {/* نوار اطلاعیه */}
      <div className="bg-persimmon text-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-1.5 text-[0.74rem] font-semibold sm:text-[0.78rem]">
          <p className="flex items-center gap-1.5 truncate">
            <Snowflake size={13} className="shrink-0" />
            زنجیرهٔ سرد تا درِ خانه · ارسال رایگان بالای {faNum(2000000)} تومان
          </p>
          <a
            href="tel:+981342220000"
            className="hidden items-center gap-1.5 hover:underline sm:flex"
          >
            <Phone size={13} />
            ۰۱۳ ۴۲۲۲ ۰۰۰۰
          </a>
        </div>
      </div>

      {/* نوار اصلی */}
      <div className="paper-grain border-b-4 border-pine bg-kraft/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1400px] items-center gap-4 px-4 py-2.5">
          <Link href="/" className="group flex items-center gap-2.5">
            <Logo className="h-12 w-12 transition-transform duration-300 group-hover:-rotate-6" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[2.1rem] leading-none text-pine">
                لوتکا
              </span>
              <span className="mt-1 text-[0.6rem] tracking-[0.3em] text-persimmon-600">
                پیشخوان تازه
              </span>
            </span>
          </Link>

          <nav className="mr-auto hidden items-center gap-1 lg:flex">
            {NAV.map((n) => {
              const active = pathname === n.href;
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative px-3.5 py-2 text-[0.95rem] font-bold transition-colors ${
                    active ? "text-pine" : "text-ink/70 hover:text-persimmon-600"
                  }`}
                >
                  {n.label}
                  {active && (
                    <span className="absolute inset-x-2 -bottom-1 h-[4px] bg-persimmon" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mr-auto flex items-center gap-2 lg:mr-0">
            <Link
              href="/auth"
              className="hidden items-center gap-1.5 border-2 border-pine px-3 py-2 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-kraft sm:flex"
            >
              <User size={15} />
              {user ? user.fullName || "حساب من" : "ورود / ثبت‌نام"}
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="relative flex items-center gap-2 border-2 border-pine bg-persimmon px-3.5 py-2 text-sm font-black text-white shadow-[4px_4px_0_var(--color-pine)] transition-transform hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-pine)]"
            >
              <ShoppingBasket size={17} />
              <span className="hidden sm:inline">سبد خرید</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-kraft px-1 text-[0.7rem] font-black text-pine tabular-nums">
                {faNum(count)}
              </span>
            </button>

            <button
              onClick={() => setMenu((v) => !v)}
              aria-label="منو"
              className="border-2 border-pine p-2 text-pine lg:hidden"
            >
              {menu ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* نوار پیشرفت خواندن */}
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="absolute inset-x-0 -bottom-1 z-10 h-1 origin-right bg-persimmon"
          aria-hidden
        />

        {menu && (
          <nav className="border-t-2 border-pine bg-kraft px-4 py-2 lg:hidden">
            <ul className="grid grid-cols-2 gap-1.5">
              {NAV.map((n) => (
                <li key={n.href}>
                  <Link
                    href={n.href}
                    className={`block px-3 py-3 text-center text-sm font-bold ${
                      pathname === n.href
                        ? "bg-pine text-kraft"
                        : "border border-pine/25 text-ink/80 hover:border-pine"
                    }`}
                  >
                    {n.label}
                  </Link>
                </li>
              ))}
              <li className="col-span-2">
                <Link
                  href="/auth"
                  className="block bg-persimmon px-3 py-3 text-center text-sm font-black text-white"
                >
                  ورود / ثبت‌نام
                </Link>
              </li>
            </ul>
          </nav>
        )}
      </div>
    </header>
  );
}
