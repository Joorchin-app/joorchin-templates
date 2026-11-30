"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CartBadge, useCart } from "@/components/cart-provider";
import { FREE_SHIPPING_THRESHOLD_CENTS } from "@/lib/pricing";
import { formatMoney } from "@/lib/format";

type Suggestion = {
  slug: string;
  name: string;
  brandName: string;
  categoryName: string;
  priceCents: number;
  imageUrl: string;
};

const CATEGORIES = [
  { slug: "jacks", name: "جک و بالابر", icon: "🏗️", blurb: "جک‌های ۳ تا ۵۰ تن، پایه جک و کیت سرویس" },
  { slug: "brakes", name: "ترمز و دیسک", icon: "🛞", blurb: "دیسک، لنت، شلنگ، کیت ترمز" },
  { slug: "filters", name: "فیلتر و تنفس موتور", icon: "🌀", blurb: "روغن، هوا، کابین، سوخت" },
  { slug: "ignition", name: "سیستم جرقه", icon: "⚡", blurb: "شمع، کویل، وایر" },
  { slug: "suspension", name: "جلوبندی و فرمان", icon: "🔧", blurb: "کویل‌اور، بازو، بوش" },
  { slug: "electrical", name: "برق و سنسور", icon: "🔋", blurb: "باتری، دینام، سنسور اکسیژن" },
  { slug: "lighting", name: "روشنایی", icon: "💡", blurb: "LED، HID، چراغ عقب" },
  { slug: "engine", name: "موتور و انتقال قدرت", icon: "⚙️", blurb: "توربو، پیستون، تسمه تایم" },
  { slug: "cooling", name: "خنک‌کاری", icon: "❄️", blurb: "رادیاتور، فن، شلنگ سیلیکونی" },
];

const PAGE_LINKS: { href: string; label: string; badge?: string }[] = [
  { href: "/catalog", label: "همه‌ی قطعات" },
  { href: "/jacks", label: "جک‌های تعمیرگاهی", badge: "جدید" },
  { href: "/jacks/anatomy", label: "جداسازی سه‌بعدی جک" },
  { href: "/garage", label: "گاراژ من" },
  { href: "/brands", label: "برندها" },
  { href: "/deals", label: "تخفیف‌ها" },
];

export default function SiteHeader() {
  const [term, setTerm] = useState("");
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [searchOpen, setSearchOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { count } = useCart();
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setMegaOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (term.trim().length < 2) {
      setSuggestions([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    const controller = new AbortController();
    const timer = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(term)}`, { signal: controller.signal })
        .then((response) => response.json())
        .then((data) => {
          setSuggestions(Array.isArray(data.items) ? data.items : []);
          setSearchOpen(true);
        })
        .catch(() => undefined)
        .finally(() => setLoading(false));
    }, 220);
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [term]);

  useEffect(() => {
    function onClick(event: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) setSearchOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  function submitSearch(event: React.FormEvent) {
    event.preventDefault();
    if (!term.trim()) return;
    setSearchOpen(false);
    router.push(`/catalog?q=${encodeURIComponent(term.trim())}`);
  }

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-ink/95 backdrop-blur-xl">
      <div className="hidden border-b border-white/10 bg-surface/60 lg:block">
        <div className="shell flex h-9 items-center justify-between text-[11px] text-zinc-400">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-mint" /> ۱۴۲٬۰۰۰ قطعه موجود در انبار
            </span>
            <span>
              ارسال رایگان برای سفارش‌های بالای {formatMoney(FREE_SHIPPING_THRESHOLD_CENTS)}
            </span>
            <span>شعبه‌ی پخش: هر روز ۷ صبح تا ۷ عصر</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/support" className="link-quiet">
              مرکز پشتیبانی
            </Link>
            <Link href="/track" className="link-quiet">
              پیگیری سفارش
            </Link>
            <Link href="/about" className="link-quiet">
              درباره‌ی آپکس‌فورج
            </Link>
            <a href="tel:+18005550199" className="code text-zinc-200">
              1-800-555-0199
            </a>
          </div>
        </div>
      </div>

      <div className="shell flex h-16 items-center gap-4 lg:h-20 lg:gap-6">
        <Link href="/" className="group flex shrink-0 items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-[#b81f16] shadow-[0_8px_24px_-8px_rgba(255,61,46,0.9)]">
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-white" fill="none">
              <path
                d="M12 3l3.2 5.4 6.1 1.3-4.3 4.5.9 6.2L12 17.8 6.1 20.4l.9-6.2L2.7 9.7l6.1-1.3L12 3z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className="leading-none">
            <span className="display block text-lg text-white transition group-hover:text-accent-soft">
              آپکس‌فورج
            </span>
            <span className="kicker block">گروه قطعات خودرو</span>
          </span>
        </Link>

        <div ref={boxRef} className="relative hidden flex-1 lg:block">
          <form onSubmit={submitSearch} className="relative">
            <svg
              viewBox="0 0 24 24"
              className="pointer-events-none absolute start-4 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500"
              fill="none"
            >
              <path
                d="M21 21l-4.3-4.3M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
            <input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              onFocus={() => suggestions.length > 0 && setSearchOpen(true)}
              placeholder="جست‌وجوی ۱۴۲٬۰۰۰ قطعه — مثلاً «کویل اور» یا کد APX-JAK-101"
              className="field h-11 rounded-full pe-24 ps-11"
              aria-label="جست‌وجوی قطعات"
            />
            <button
              type="submit"
              className="absolute end-1.5 top-1/2 h-8 -translate-y-1/2 rounded-full bg-accent px-4 text-xs font-bold text-white transition hover:bg-accent-soft"
            >
              جست‌وجو
            </button>
          </form>

          {searchOpen ? (
            <div className="absolute inset-x-0 top-full mt-2 overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 shadow-2xl">
              <div className="flex items-center justify-between border-b border-white/5 px-4 py-2">
                <span className="kicker">
                  {loading ? "در حال جست‌وجو…" : `${suggestions.length} نتیجه`}
                </span>
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="kicker transition hover:text-white"
                >
                  بستن
                </button>
              </div>
              {suggestions.length === 0 ? (
                <p className="px-4 py-6 text-sm text-zinc-500">
                  هیچ قطعه‌ای با «{term}» پیدا نشد. کد قطعه، برند یا نام دسته را امتحان کنید.
                </p>
              ) : (
                <ul className="max-h-[380px] overflow-y-auto">
                  {suggestions.map((item) => (
                    <li key={item.slug}>
                      <Link
                        href={`/parts/${item.slug}`}
                        onClick={() => setSearchOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 transition hover:bg-surface-2"
                      >
                        <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-surface-2">
                          <Image
                            src={item.imageUrl}
                            alt={item.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        </span>
                        <span className="min-w-0 flex-1">
                          <span className="block truncate text-sm font-semibold text-white">
                            {item.name}
                          </span>
                          <span className="kicker block">
                            {item.brandName} · {item.categoryName}
                          </span>
                        </span>
                        <span className="mono shrink-0 text-sm font-bold text-accent-soft">
                          {formatMoney(item.priceCents)}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
              <Link
                href={`/catalog?q=${encodeURIComponent(term)}`}
                onClick={() => setSearchOpen(false)}
                className="block border-t border-white/5 px-4 py-3 text-center text-xs font-semibold text-accent transition hover:bg-surface-2"
              >
                دیدن همه‌ی نتایج
              </Link>
            </div>
          ) : null}
        </div>

        <nav className="ms-auto hidden items-center gap-1 lg:flex">
          <Link
            href="/garage"
            className="flex items-center gap-2 rounded-full bg-surface-2 px-4 py-2.5 text-sm font-semibold text-zinc-200 ring-1 ring-white/10 transition hover:bg-surface-3"
          >
            🚗 قطعه‌ی خودروی خود را پیدا کنید
          </Link>
          <CartBadge />
        </nav>

        <div className="ms-auto flex items-center gap-2 lg:hidden">
          <Link
            href="/catalog"
            aria-label="جست‌وجو"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-zinc-200" fill="none">
              <path
                d="M21 21l-4.3-4.3M17 10.5a6.5 6.5 0 1 1-13 0 6.5 6.5 0 0 1 13 0z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </Link>
          <CartBadge />
          <button
            type="button"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label="باز و بسته کردن منو"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-2 ring-1 ring-white/10"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5 text-zinc-200" fill="none">
              {mobileOpen ? (
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              )}
            </svg>
          </button>
        </div>
      </div>

      <div className="hidden border-t border-white/10 bg-surface/40 lg:block">
        <div className="shell flex h-12 items-center gap-1 text-sm" onMouseLeave={() => setMegaOpen(false)}>
          <div className="relative">
            <button
              type="button"
              onMouseEnter={() => setMegaOpen(true)}
              onClick={() => setMegaOpen((value) => !value)}
              className="flex items-center gap-2 rounded-lg px-3 py-2 font-semibold text-white transition hover:bg-white/5"
            >
              همه‌ی دسته‌ها
              <svg
                viewBox="0 0 24 24"
                className={`h-3.5 w-3.5 transition-transform ${megaOpen ? "rotate-180" : ""}`}
                fill="none"
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
            {megaOpen ? (
              <div className="absolute start-0 top-full z-50 w-[760px] overflow-hidden rounded-2xl bg-surface ring-1 ring-white/10 shadow-2xl">
                <div className="grid grid-cols-2 gap-1 p-3">
                  {CATEGORIES.map((category) => (
                    <Link
                      key={category.slug}
                      href={`/catalog?category=${category.slug}`}
                      className={`flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-surface-2 ${
                        category.slug === "jacks"
                          ? "col-span-2 bg-accent/10 ring-1 ring-accent/30"
                          : ""
                      }`}
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-surface-3 text-lg">
                        {category.icon}
                      </span>
                      <span>
                        <span className="block text-sm font-semibold text-white">{category.name}</span>
                        <span className="block text-xs text-zinc-500">{category.blurb}</span>
                      </span>
                    </Link>
                  ))}
                </div>
                <div className="flex items-center justify-between border-t border-white/5 bg-surface-2/50 px-5 py-3">
                  <span className="text-xs text-zinc-400">
                    نمی‌دانید چه چیزی مناسب است؟ از جست‌وجوگر گاراژ استفاده کنید.
                  </span>
                  <Link href="/garage" className="btn-primary h-9 text-xs">
                    باز کردن گاراژ
                  </Link>
                </div>
              </div>
            ) : null}
          </div>

          {PAGE_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="flex items-center gap-2 rounded-lg px-3 py-2 text-zinc-300 transition hover:bg-white/5 hover:text-white"
            >
              {link.label}
              {link.badge ? (
                <span className="rounded-full bg-accent px-1.5 py-0.5 text-[9px] font-bold leading-none text-white">
                  {link.badge}
                </span>
              ) : null}
            </Link>
          ))}
          {count > 0 ? (
            <Link
              href="/checkout"
              className="ms-auto rounded-lg bg-accent/10 px-3 py-2 text-xs font-bold text-accent-soft ring-1 ring-accent/30"
            >
              {count} قطعه آماده‌ی پرداخت
            </Link>
          ) : null}
        </div>
      </div>

      {mobileOpen ? (
        <div className="border-t border-white/10 bg-surface/80 lg:hidden">
          <form onSubmit={submitSearch} className="shell flex gap-2 py-3">
            <input
              value={term}
              onChange={(event) => setTerm(event.target.value)}
              placeholder="جست‌وجوی قطعات…"
              className="field h-11"
              aria-label="جست‌وجوی قطعات"
            />
            <button type="submit" className="btn-primary h-11 px-4">
              برو
            </button>
          </form>
          <div className="shell grid grid-cols-2 gap-2 pb-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category.slug}
                href={`/catalog?category=${category.slug}`}
                className={`card flex items-center gap-2 px-3 py-3 text-sm text-zinc-200 ${
                  category.slug === "jacks" ? "ring-1 ring-accent/30" : ""
                }`}
              >
                <span>{category.icon}</span>
                {category.name}
              </Link>
            ))}
            <Link href="/garage" className="btn-primary col-span-2">
              🚗 قطعه‌ی خودروی خود را پیدا کنید
            </Link>
            <Link href="/jacks" className="btn-dark">
              جک‌های تعمیرگاهی
            </Link>
            <Link href="/jacks/anatomy" className="btn-dark">
              جداسازی سه‌بعدی
            </Link>
            <Link href="/deals" className="btn-dark">
              تخفیف‌ها
            </Link>
            <Link href="/brands" className="btn-dark">
              برندها
            </Link>
            <Link href="/support" className="btn-dark">
              پشتیبانی
            </Link>
            <Link href="/track" className="btn-dark">
              پیگیری سفارش
            </Link>
          </div>
        </div>
      ) : null}
    </header>
  );
}
