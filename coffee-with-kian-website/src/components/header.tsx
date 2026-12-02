"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShoppingBag, Menu, X, ArrowUpLeft } from "lucide-react";
import { useCart } from "@/components/cart";
import { navLinks } from "@/lib/catalog";

export function Header() {
  const { count, setOpen } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-500 ${
          scrolled
            ? "border-b border-ink/15 bg-paper/92 backdrop-blur-md"
            : "border-b border-transparent bg-gradient-to-b from-paper/90 via-paper/55 to-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between gap-6 px-5 md:h-[74px] md:px-8">
          <a href="#top" className="flex items-baseline gap-3">
            <span className="font-display text-[24px] leading-none font-semibold md:text-[27px]">
              قهوه با کیان
            </span>
            <span
              dir="ltr"
              className="hidden font-mono text-[9px] text-crema uppercase lg:inline"
            >
              Coffee with Kian
            </span>
          </a>

          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group flex items-center gap-1.5 text-[13.5px] font-medium transition hover:text-crema"
              >
                <span className="num font-mono text-[9px] text-ink/40 group-hover:text-crema">
                  {l.n}
                </span>
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href="#studio"
              className="hidden items-center gap-1.5 border border-ink/25 px-4 py-2 text-[11.5px] font-medium transition hover:bg-ink hover:text-paper sm:flex"
            >
              دریافت پیشنهاد
              <ArrowUpLeft size={13} />
            </a>
            <button
              onClick={() => setOpen(true)}
              className="relative flex items-center gap-2 bg-ink px-4 py-2.5 text-[11.5px] font-medium text-paper transition hover:bg-crema"
            >
              <ShoppingBag size={14} />
              <span className="hidden sm:inline">سبد</span>
              <span className="num font-mono text-[11px]">
                ({String(count).padStart(2, "0")})
              </span>
            </button>
            <button
              onClick={() => setMenu(true)}
              className="grid h-10 w-10 place-items-center border border-ink/25 lg:hidden"
              aria-label="باز کردن منو"
            >
              <Menu size={16} />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menu && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-roast text-paper lg:hidden"
          >
            <div className="flex h-16 items-center justify-between px-5">
              <span className="font-display text-xl font-semibold">
                قهوه با کیان
              </span>
              <button
                onClick={() => setMenu(false)}
                aria-label="بستن منو"
                className="grid h-10 w-10 place-items-center border border-paper/30"
              >
                <X size={16} />
              </button>
            </div>
            <nav className="mt-6 flex flex-col px-5">
              {navLinks.map((l, i) => (
                <motion.a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenu(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i }}
                  className="flex items-baseline gap-4 border-b border-paper/15 py-4"
                >
                  <span className="num font-mono text-[10px] text-crema-soft">
                    {l.n}
                  </span>
                  <span className="font-display text-[26px]">{l.label}</span>
                </motion.a>
              ))}
            </nav>
            <p className="mt-8 px-5 font-mono text-[11px] text-paper/50">
              برشته‌کاری سه‌شنبه و جمعه · ارسال تا ۴۸ ساعت
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function SectionRail() {
  const [active, setActive] = useState("");

  useEffect(() => {
    const ids = navLinks.map((l) => l.href.slice(1));
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) obs.observe(el);
    });
    return () => obs.disconnect();
  }, []);

  return (
    <div className="fixed top-1/2 end-5 z-30 hidden -translate-y-1/2 flex-col items-start gap-3 min-[1760px]:flex">
      {navLinks.map((l) => {
        const on = active === l.href.slice(1);
        return (
          <a
            key={l.href}
            href={l.href}
            className="group flex flex-row-reverse items-center gap-2 font-mono text-[10px]"
          >
            <span
              className={`hidden transition-all duration-300 group-hover:inline ${
                on ? "text-crema" : "text-ink/40"
              }`}
            >
              {l.label}
            </span>
            <span
              className={`num transition-all duration-300 ${
                on ? "text-crema" : "text-ink/35"
              }`}
            >
              {l.n}
            </span>
            <span
              className={`h-px transition-all duration-300 ${
                on ? "w-7 bg-crema" : "w-3 bg-ink/30 group-hover:w-5"
              }`}
            />
          </a>
        );
      })}
    </div>
  );
}
