import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { Info, Menu, Phone, ShoppingBasket, Snowflake, User, X } from "lucide-react";
import Logo from "./Logo";
import { useCart } from "./CartProvider";
import { faNum } from "@/lib/format";
import { configured } from "@/lib/joorchin";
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
  const pathname = useLocation().pathname;
  const { count, setOpen } = useCart();
  const [menu, setMenu] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setMenu(false), [pathname]);

  // Close the mobile menu on Escape, and reset it if the viewport grows to
  // desktop (otherwise it pops back open when the window shrinks again).
  useEffect(() => {
    if (!menu) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenu(false);
        menuButtonRef.current?.focus();
      }
    };
    const media = window.matchMedia("(min-width: 1024px)");
    const onChange = () => {
      if (media.matches) setMenu(false);
    };
    document.addEventListener("keydown", onKeyDown);
    media.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      media.removeEventListener("change", onChange);
    };
  }, [menu]);

  // rAF-throttled scroll listener: the shadow only depends on a boolean, so
  // avoid re-rendering the header on every scroll event.
  useEffect(() => {
    let frame = 0;
    let scheduled = false;
    const update = () => {
      scheduled = false;
      setScrolled(window.scrollY > 8);
    };
    const onScroll = () => {
      if (!scheduled) {
        scheduled = true;
        frame = requestAnimationFrame(update);
      }
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header className="sticky top-0 z-40">
      {!configured && (
        <div className="bg-pine text-kraft [padding-top:env(safe-area-inset-top)]">
          <p role="status" className="mx-auto flex max-w-[1400px] items-center justify-center gap-1.5 px-4 py-1.5 text-center text-[0.72rem] leading-5 font-semibold sm:text-[0.78rem]">
            <Info size={13} aria-hidden className="shrink-0" />
            حالت پیش‌نمایش محلی — فروشگاه به جورچین متصل نیست؛ اطلاعات نمایشی است و ثبت سفارش و پیام غیرفعال‌اند.
          </p>
        </div>
      )}
      <div className={`bg-persimmon text-white ${configured ? "[padding-top:env(safe-area-inset-top)]" : ""}`}>
        <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-1.5 text-[0.74rem] font-semibold sm:text-[0.78rem]">
          <p className="flex min-w-0 items-center gap-1.5 truncate">
            <Snowflake size={13} className="shrink-0" />
            <span className="truncate">{site.announcement}</span>
          </p>
          <a
            href={`tel:${site.phoneHref}`}
            className="hidden min-h-6 items-center gap-1.5 hover:underline sm:flex"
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
        <div className="mx-auto flex max-w-[1400px] items-center gap-2 px-4 py-2 sm:gap-3 sm:py-2.5">
          <Link to="/" className="group flex min-w-0 shrink items-center gap-2.5">
            <Logo className="h-10 w-10 shrink-0 transition-transform duration-300 group-hover:-rotate-6 sm:h-12 sm:w-12" />
            <span className="flex min-w-0 flex-col leading-none">
              <span className="font-display text-[1.55rem] leading-none text-pine sm:text-[2.1rem]">
                {site.name}
              </span>
              <span className="mt-1 truncate text-[0.62rem] font-bold text-persimmon-deep sm:text-[0.68rem]">
                {site.tagline}
              </span>
            </span>
          </Link>

          <nav aria-label="ناوبری اصلی" className="mr-auto hidden items-center gap-0.5 lg:flex">
            {NAV.map((n) => {
              const active = n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
              return (
                <Link
                  key={n.href}
                  to={n.href}
                  className={`relative inline-flex min-h-11 items-center px-3.5 py-2 text-[0.95rem] font-bold transition-colors ${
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

          <div className="mr-auto flex shrink-0 items-center gap-2 lg:mr-0">
            <a
              href={`tel:${site.phoneHref}`}
              className="hidden min-h-11 items-center gap-1.5 border-2 border-pine px-3 py-2 text-sm font-bold text-pine transition-colors hover:bg-pine hover:text-kraft sm:flex"
            >
              <Phone size={15} />
              سفارش تلفنی
            </a>

            <button
              type="button"
              onClick={() => setOpen(true)}
              className="relative flex min-h-11 items-center gap-2 border-2 border-pine bg-persimmon px-3 py-2 text-sm font-black text-white shadow-[4px_4px_0_var(--color-pine)] transition-transform hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-pine)]"
              aria-label={`سبد خرید، ${faNum(count)} قلم`}
            >
              <ShoppingBasket size={17} />
              <span className="hidden sm:inline">سبد خرید</span>
              <span className="grid h-5 min-w-5 place-items-center rounded-full bg-kraft px-1 text-[0.7rem] font-black text-pine tabular-nums">
                {faNum(count)}
              </span>
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenu((v) => !v)}
              className="grid h-11 w-11 place-items-center border-2 border-pine text-pine lg:hidden"
              aria-label={menu ? "بستن منو" : "باز کردن منو"}
              aria-expanded={menu}
              aria-controls="mobile-menu"
            >
              {menu ? <X size={19} /> : <Menu size={19} />}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`grid transition-[grid-template-rows,opacity,visibility] duration-300 ease-out lg:hidden ${
            menu
              ? "visible opacity-100 [grid-template-rows:1fr]"
              : "invisible opacity-0 [grid-template-rows:0fr]"
          }`}
        >
          <nav aria-label="ناوبری موبایل" className="overflow-hidden border-t border-kraft-line">
            <ul className="mx-auto grid max-w-[1400px] gap-1 px-4 py-3">
              {NAV.map((n) => {
                const active =
                  n.href === "/" ? pathname === "/" : pathname.startsWith(n.href);
                return (
                  <li key={n.href}>
                    <Link
                      to={n.href}
                      tabIndex={menu ? undefined : -1}
                      className={`flex min-h-11 items-center justify-between border-r-4 px-3 py-2.5 text-[0.98rem] font-bold ${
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
              <li>
                <a
                  href={`tel:${site.phoneHref}`}
                  tabIndex={menu ? undefined : -1}
                  className="flex min-h-11 items-center justify-between border-r-4 border-transparent px-3 py-2.5 text-[0.98rem] font-bold text-persimmon-deep sm:hidden"
                >
                  سفارش تلفنی
                  <User size={16} />
                </a>
              </li>
            </ul>
          </nav>
        </div>
      </div>
    </header>
  );
}
