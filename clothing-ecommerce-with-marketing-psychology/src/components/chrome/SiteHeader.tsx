"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Search, Heart, ShoppingBag, Menu, X } from "lucide-react";

const NAV = [
  { href: "/shop?sort=newest", label: "New in" },
  { href: "/men", label: "Men" },
  { href: "/women", label: "Women" },
  { href: "/shop", label: "The index" },
  { href: "/shop?sort=price-asc", label: "Sale" },
];

const TICKER = [
  "Free standard shipping over $250",
  "30-day free returns, no questions",
  "First order — code FIRST10",
  "Carbon-neutral delivery on every order",
  "Complimentary hemming on all tailoring",
];

export default function SiteHeader() {
  const [count, setCount] = useState(0);
  const [wish, setWish] = useState(0);
  const [openSearch, setOpenSearch] = useState(false);
  const [openMenu, setOpenMenu] = useState(false);
  const [q, setQ] = useState("");
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const load = async () => {
      try {
        const [c, w] = await Promise.all([
          fetch("/api/cart").then((r) => r.json()),
          fetch("/api/wishlist").then((r) => r.json()),
        ]);
        setCount(c.count ?? 0);
        setWish(w.ids?.length ?? 0);
      } catch {
        /* ignore */
      }
    };
    load();
    const onFocus = () => load();
    window.addEventListener("visibilitychange", onFocus);
    window.addEventListener("cart:changed", onFocus);
    return () => {
      window.removeEventListener("visibilitychange", onFocus);
      window.removeEventListener("cart:changed", onFocus);
    };
  }, []);

  useEffect(() => {
    setOpenMenu(false);
    setOpenSearch(false);
  }, [pathname]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(`/shop?q=${encodeURIComponent(q)}`);
  };

  return (
    <>
      <div className="overflow-hidden bg-ink py-2 text-paper">
        <div className="marquee">
          {[0, 1].map((k) => (
            <span key={k} className="flex shrink-0 items-center">
              {TICKER.map((t) => (
                <span key={t} className="label flex items-center px-6 opacity-90">
                  {t}
                  <span className="ml-6 text-vermilion">✳</span>
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      <header className="sticky top-0 z-50 border-b border-rule bg-paper/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-[1600px] items-center gap-6 px-4 md:px-8">
          <button
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setOpenMenu((v) => !v)}
          >
            {openMenu ? <X size={20} /> : <Menu size={20} />}
          </button>

          <Link href="/" className="group flex items-baseline gap-2">
            <span className="display text-3xl leading-none tracking-tight">J·T</span>
            <span className="label hidden text-muted sm:block">Atelier — est. 1998</span>
          </Link>

          <nav className="ml-auto hidden items-center gap-7 md:flex">
            {NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className="label-lg link-underline py-1 hover:text-vermilion"
              >
                {n.label}
              </Link>
            ))}
          </nav>

          <div className="ml-auto flex items-center gap-4 md:ml-6">
            <form
              onSubmit={submit}
              className={`hidden items-center border-b border-ink transition-all sm:flex ${
                openSearch ? "w-40 md:w-64" : "w-8 border-transparent"
              }`}
            >
              <button
                type={openSearch ? "submit" : "button"}
                onClick={() => !openSearch && setOpenSearch(true)}
                aria-label="Search"
                className="p-1"
              >
                <Search size={17} />
              </button>
              {openSearch && (
                <input
                  autoFocus
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search the index"
                  className="w-full bg-transparent px-2 py-1.5 text-sm outline-none placeholder:text-muted"
                />
              )}
            </form>

            <Link href="/wishlist" className="relative p-1" aria-label="Wishlist">
              <Heart size={17} />
              {wish > 0 && (
                <span className="num absolute -right-2 -top-1 bg-vermilion px-1 text-[9px] font-semibold text-paper">
                  {wish}
                </span>
              )}
            </Link>

            <Link href="/cart" className="relative flex items-center gap-2 p-1" aria-label="Cart">
              <ShoppingBag size={17} />
              <span
                className={`num flex h-5 min-w-5 items-center justify-center px-1 text-[10px] font-semibold ${
                  count ? "bg-ink text-paper" : "border border-rule text-muted"
                }`}
              >
                {count}
              </span>
            </Link>
          </div>
        </div>

        {openMenu && (
          <nav className="border-t border-rule md:hidden">
            {NAV.map((n) => (
              <Link
                key={n.label}
                href={n.href}
                className="label-lg block border-b border-rule px-4 py-4 hover:bg-band"
              >
                {n.label}
              </Link>
            ))}
            <form onSubmit={submit} className="flex items-center px-4 py-3">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search the index"
                className="field"
              />
            </form>
          </nav>
        )}
      </header>
    </>
  );
}
