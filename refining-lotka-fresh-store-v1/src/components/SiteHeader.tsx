"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "@/components/Logo";
import { useCart } from "@/lib/cart";
import { faNum } from "@/lib/format";
import { useSettings } from "@/lib/useSettings";

const NAV = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/#about", label: "دربارهٔ لوتکا" },
  { href: "/faq", label: "پرسش‌ها" },
  { href: "/contact", label: "تماس" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const { count, setOpen } = useCart();
  const { ui } = useSettings();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMenuOpen(false), [pathname]);

  return (
    <header className="sticky top-0 z-40">
      {ui.announcement ? (
        <div className="bg-deep px-4 py-1.5 text-center text-[0.78rem] font-medium text-ice/95">
          {ui.announcement}
        </div>
      ) : null}

      <div
        className={`border-b transition-colors duration-200 ${
          scrolled
            ? "border-line bg-ice/92 backdrop-blur-md"
            : "border-transparent bg-ice/70 backdrop-blur-sm"
        }`}
      >
        <div className="mx-auto flex h-[72px] w-full max-w-6xl items-center gap-4 px-5">
          <Link href="/" aria-label="لوتکا — صفحهٔ اصلی" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="ناوبری اصلی" className="mx-auto hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV.map((item) => {
                const active = item.href === pathname;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`relative rounded-full px-4 py-2 text-[0.95rem] transition-colors ${
                        active
                          ? "font-bold text-deep"
                          : "text-ink-soft hover:bg-ice-deep hover:text-ink"
                      }`}
                    >
                      {item.label}
                      {active ? (
                        <span className="absolute inset-x-4 -bottom-0.5 h-px bg-deep" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="mr-auto flex items-center gap-2 lg:mr-0">
            <Link
              href="/admin"
              className="hidden rounded-full border border-line px-4 py-2 text-[0.85rem] text-ink-soft transition hover:border-deep hover:text-deep sm:block"
            >
              ورود مدیر
            </Link>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="group flex items-center gap-2 rounded-full bg-deep px-4 py-2.5 text-[0.9rem] font-bold text-ice transition hover:bg-ink"
              aria-label={`سبد خرید، ${faNum(count)} کالا`}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M4 6h2l2.2 9.4a2 2 0 0 0 2 1.6h6.9a2 2 0 0 0 1.9-1.4L21 9H7"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="10.5" cy="20" r="1.3" fill="currentColor" />
                <circle cx="17.5" cy="20" r="1.3" fill="currentColor" />
              </svg>
              <span className="num">{faNum(count)}</span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink transition hover:border-deep lg:hidden"
              aria-expanded={menuOpen}
              aria-label="منو"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
                {menuOpen ? (
                  <path
                    d="M6 6l12 12M18 6L6 18"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                ) : (
                  <path
                    d="M4 7h16M4 12h16M4 17h16"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen ? (
          <nav aria-label="منوی موبایل" className="border-t border-line bg-ice px-5 py-3 lg:hidden">
            <ul className="flex flex-col">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="block border-b border-line/70 py-3 text-[1rem] text-ink transition hover:text-deep last:border-0"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/admin" className="block py-3 text-[1rem] text-crest">
                  ورود مدیر
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
