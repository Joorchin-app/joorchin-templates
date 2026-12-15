"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, ShoppingBasket, Snowflake, User, X } from "lucide-react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import { faNum } from "@/lib/format";
import type { SiteConfig } from "@/lib/content";

export const NAV = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/services", label: "خدمات" },
  { href: "/gallery", label: "گالری" },
  { href: "/faq", label: "سوالات" },
  { href: "/contact", label: "تماس" },
];

export default function Header({ site }: { site: SiteConfig }) {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setMenu(false), [pathname]);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-persimmon text-white">
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-1.5 text-[0.74rem] font-semibold sm:text-[0.78rem]">
          <p className="flex min-w-0 items-center gap-1.5 truncate">
            <Snowflake size={13} className="shrink-0" />
            <span className="truncate">{site.announcement}</span>
          </p>
          <a
            href={`tel:${site.phoneHref}`}
            className="hidden items-center gap-1.5 hover:underline sm:flex"
          >
            <Phone size={13} />
            {site.phone}
          </a>
        </div>
      </div>

      <div
        className={`paper-grain border-b-4 border-pine bg-kraft/95 transition-shadow backdrop-blur ${
          scrolled ? "shadow-[0_10px_24px_-18px_rgba(15,59,51,0.9)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1400px] items-center gap-3 px-4 py-2.5">
          <Link href="/" className="group flex shrink-0 items-center gap-2.5">
            <Logo className="h-11 w-11 transition-transform duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12" />
            <span className="flex flex-col leading-none">
              <span className="font-display text-[1.9rem] leading-none text-pine sm:text-[2.1rem]">
                {site.name}
              </span>
              <span className="mt-1 text-[0.6rem] font-bold tracking-[0.3em] text-persimmon-deep">
                {site.tagline}
              </span>
            </span>
          </Link>

          <nav className="mr-auto hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative px-3.5 py-2 text-[0.95rem] font-bold transition-colors ${
                    active ? "text-pine" : "text-ink/70 hover:text-persimmon-deep"
                  }`}
                >
                  {n.label}
                  {active && (
                    <span className="absolute inset-x-2 -bottom-0.5 h-[4px] bg-persimmon" />
                  )}
                </Link>
              );
            })}
          </nav>

          <div className="mr-auto flex items-center gap-2 lg:mr-0">
            <Link
              href="/contact"
              className="hidden items-center gap-1.5 border-2 border-pine px-3 py-2 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-kraft sm:flex"
            >
              <User size={15} />
              سفارش تلفنی
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative flex items-center gap-2 border-2 border-pine bg-persimmon px-3 py-2 text-sm font-black text-white shadow-[4px_4px_0_var(--color-pine)] transition-transform hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-pine)]"
              aria-label={`سبد خرید، ${faNum(count)} قلم`}
            >
              <ShoppingBasket size={17} />
              <span className="hidden sm:inline">سبد خرید</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-kraft px-1 text-[0.7rem] font-black text-pine tabular-nums">
                {faNum(count)}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenu((v) => !v)}
              className="grid h-10 w-10 place-items-center border-2 border-pine text-pine lg:hidden"
              aria-label={menu ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menu}
            >
              {menu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <AnimatePresence initial={false}>
          {menu && (
            <motion.nav
              key="mobile-nav"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-kraft-line lg:hidden"
            >
              <ul className="mx-auto grid max-w-[1400px] gap-1 px-4 py-3">
                {NAV.map((n) => {
                  const active =
                    n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
                  return (
                    <li key={n.href}>
                      <Link
                        href={n.href}
                        className={`flex items-center justify-between border-r-4 px-3 py-2.5 text-[0.98rem] font-bold ${
                          active
                            ? "border-persimmon bg-kraft-deep text-pine"
                            : "border-transparent text-ink/75"
                        }`}
                      >
                        {n.label}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
