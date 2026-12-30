import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Boxes, ChevronLeft, ChevronRight, Plus, Minus, Search, ShoppingCart, Star } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, toFa, toman } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { IMG, PACKAGES, PRODUCTS } from "@/data/catalog";
import { MaskedHeading, Reveal, SectionKicker } from "@/components/ui";
import { useShop } from "@/store/shop";

const SORTS = [
  { key: "popular", label: "پرفروش" },
  { key: "new", label: "به‌روزترین" },
  { key: "cheap", label: "ارزان‌ترین" },
] as const;

export default function SearchPage() {
  const navigate = useNavigate();
  const { addToCart, pushToast } = useShop();
  const [term, setTerm] = useState("");
  const [sort, setSort] = useState<(typeof SORTS)[number]["key"]>("popular");
  const [qty, setQty] = useState<Record<string, number>>({});

  const products = useMemo(() => {
    const t = term.trim().toLowerCase();
    const list = PRODUCTS.filter((p) => !t || [p.name, p.brand, p.form, p.summary, ...p.features].join(" ").toLowerCase().includes(t));
    const sorted = [...list];
    if (sort === "cheap") sorted.sort((a, b) => a.price - b.price);
    if (sort === "new") sorted.sort((a, b) => b.id.localeCompare(a.id));
    if (sort === "popular") sorted.sort((a, b) => b.popularity - a.popularity);
    return sorted;
  }, [term, sort]);

  const packages = useMemo(() => {
    const t = term.trim();
    if (!t) return PACKAGES.slice(0, 3);
    return PACKAGES.filter((p) => [p.name, p.tag, p.summary, ...p.includes].join(" ").includes(t));
  }, [term]);

  return (
    <>
      <section className="bg-arch-grid relative overflow-hidden pt-24 pb-14 text-white lg:pt-28">
        <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05] mix-blend-overlay" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-brand-surface px-3 py-1.5 text-xs font-medium text-brand-yellow">
            <Search className="h-3.5 w-3.5" /> جستجوی مهندسی در کاتالوگ
          </span>
          <MaskedHeading lines={["دنبال چه تجهیزاتی هستید؟"]} className="mt-4 text-3xl font-black sm:text-4xl" />
          <div className="mx-auto mt-7 flex max-w-2xl items-center gap-2 rounded-2xl border border-brand-yellow/50 bg-brand-surface p-2">
            <Search className="mr-2 h-5 w-5 shrink-0 text-brand-yellow" />
            <input
              autoFocus
              value={term}
              onChange={(e) => setTerm(e.target.value)}
              placeholder="مثلاً: ColorVu، پلاک‌خوان، هارد بنفش، پکیج باغ"
              className="w-full bg-transparent px-1 py-2 text-sm text-white placeholder:text-gray-500 focus:outline-none"
            />
            <button
              onClick={() => pushToast(term ? `${toFa(products.length)} کالا و ${toFa(packages.length)} پکیج یافت شد.` : "برای جستجو یک کلمه وارد کنید.", term ? "success" : "info")}
              className="shrink-0 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-black text-brand-graphite transition hover:bg-brand-yellow-hover"
            >
              جستجو
            </button>
          </div>
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2 text-[11px] text-gray-400">
            <span>جستجوهای پرتکرار:</span>
            {["دید در شب رنگی", "پلاک‌خوان", "PoE", "هارد ۲ ترابایت", "مدارس"].map((s) => (
              <button
                key={s}
                onClick={() => setTerm(s)}
                className="rounded-lg border border-white/10 bg-brand-surface px-2.5 py-1 text-gray-300 transition hover:border-brand-yellow hover:text-brand-yellow"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-brand-light py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <SectionKicker>{`${toFa(products.length)} کالا و ${toFa(packages.length)} پکیج مرتبط`}</SectionKicker>
            <div className="flex gap-2">
              {SORTS.map((s) => (
                <button
                  key={s.key}
                  onClick={() => setSort(s.key)}
                  className={cn(
                    "rounded-xl px-3.5 py-2 text-xs font-bold transition",
                    sort === s.key ? "bg-brand-graphite text-brand-yellow" : "bg-white text-brand-graphite hover:bg-gray-200",
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>

          {products.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-brand-steel/40 bg-white p-16 text-center">
              <Boxes className="mx-auto h-10 w-10 text-brand-steel" />
              <p className="mt-4 text-base font-black text-brand-graphite">موردی با این عبارت پیدا نشد</p>
              <p className="mx-auto mt-2 max-w-md text-sm text-brand-steel">
                املای کالا یا برند را بررسی کنید؛ یا با درخواست مشاوره، مشخصات پروژه را بفرستید تا ما پیشنهاد دهیم.
              </p>
              <button
                onClick={() => navigate(ROUTES.consultation)}
                className="mt-6 rounded-xl bg-brand-yellow px-5 py-3 text-sm font-bold text-brand-graphite transition hover:bg-brand-yellow-hover"
              >
                درخواست پیشنهاد کارشناس
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {products.map((p, i) => {
                const n = qty[p.id] ?? 1;
                return (
                  <Reveal key={p.id} delay={(i % 4) * 50}>
                    <div className="group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 transition hover:border-brand-yellow hover:shadow-industrial sm:flex-row">
                      <Link to={`${ROUTES.products}/${p.id}`} className="shrink-0">
                        <img
                          src={p.image}
                          alt={p.name}
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = `https://placehold.co/320x240/20252B/F2C230?text=IMEN`;
                          }}
                          className="h-28 w-full shrink-0 rounded-xl object-cover sm:w-40"
                        />
                      </Link>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-[11px] text-brand-steel">
                          <span>{p.brand}</span>
                          <span className="rounded bg-brand-light px-1.5 py-0.5 font-bold text-brand-graphite">{p.form}</span>
                          <span className="flex items-center gap-1 font-bold text-amber-500">
                            <Star className="h-3 w-3 fill-amber-400" /> {toFa(p.rating.toFixed(1))}
                          </span>
                        </div>
                        <h3 className="mt-1.5 text-sm font-extrabold text-brand-graphite sm:text-base">
                          <Link to={`${ROUTES.products}/${p.id}`} className="transition-colors hover:text-brand-yellow-hover">
                            {p.name}
                          </Link>
                        </h3>
                        <p className="mt-1 text-xs text-brand-steel">{p.summary}</p>
                      </div>
                      <div className="flex shrink-0 flex-row items-center justify-between gap-3 border-t border-gray-100 pt-3 sm:w-56 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
                        <span className="tnum text-sm font-black text-brand-graphite">{toman(p.price)}</span>
                        <div className="flex items-center gap-2">
                          <div className="flex items-center gap-1 rounded-xl border border-gray-200 p-1">
                            <button onClick={() => setQty((q) => ({ ...q, [p.id]: Math.max(1, n - 1) }))} aria-label="کم کردن" className="rounded-lg p-1 text-brand-steel hover:bg-brand-light">
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="tnum w-5 text-center text-xs font-black">{toFa(n)}</span>
                            <button onClick={() => setQty((q) => ({ ...q, [p.id]: n + 1 }))} aria-label="اضافه کردن" className="rounded-lg p-1 text-brand-steel hover:bg-brand-light">
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                          <button
                            onClick={() => {
                              addToCart({ id: p.id, title: p.name, price: p.price, kind: "product", meta: p.brand }, n);
                              pushToast(`${toFa(n)} عدد «${p.name}» به سبد اضافه شد.`, "success");
                            }}
                            className="flex items-center gap-1.5 rounded-xl bg-brand-yellow px-3 py-2 text-xs font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover"
                          >
                            <ShoppingCart className="h-4 w-4" /> خرید
                          </button>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}

          {packages.length > 0 && (
            <div className="mt-14">
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-lg font-black text-brand-graphite">پکیج‌های پیشنهادی</h2>
                <button onClick={() => navigate(ROUTES.packages)} className="flex items-center gap-1 text-xs font-bold text-brand-graphite hover:text-brand-yellow-hover">
                  همه پکیج‌ها <ChevronLeft className="h-4 w-4" />
                </button>
              </div>
              <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
                {packages.map((p) => (
                  <div key={p.id} className="rounded-2xl border border-gray-200 bg-white p-5 transition hover:border-brand-yellow">
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold text-brand-steel">{p.tag}</span>
                      <span className="font-mono text-[10px] text-brand-steel" dir="ltr">
                        {p.cameraCount} CH
                      </span>
                    </div>
                    <h3 className="mt-2 text-sm font-black text-brand-graphite">{p.name}</h3>
                    <p className="mt-1.5 text-xs leading-6 text-brand-steel">{p.summary}</p>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="tnum text-sm font-black text-brand-graphite">{faNumber(p.price)}</span>
                      <button
                        onClick={() => {
                          addToCart({ id: p.id, title: p.name, price: p.price, kind: "package", meta: p.cameras });
                          pushToast(`«${p.name}» به سبد اضافه شد.`, "success");
                        }}
                        className="rounded-lg bg-brand-graphite px-3 py-1.5 text-[11px] font-bold text-brand-yellow transition hover:bg-brand-surface"
                      >
                        افزودن پکیج
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-14 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-gray-200 bg-white lg:grid-cols-12">
            <div className="lg:col-span-8 p-6 sm:p-8">
              <SectionKicker>کمک لازم دارید؟</SectionKicker>
              <h2 className="mt-2 text-xl font-black text-brand-graphite">مشخصات محیط را بگویید، لیست تجهیزات را بگیرید</h2>
              <p className="mt-2 text-sm text-brand-steel">
                متراژ، تعداد ورودی، نور محیط و بودجه را برای ما بنویسید؛ نقشه جانمایی و لیست قیمت ظرف ۲۴ ساعت ارسال
                می‌شود.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <button onClick={() => navigate(ROUTES.consultation)} className="rounded-xl bg-brand-yellow px-5 py-3 text-sm font-extrabold text-brand-graphite transition hover:bg-brand-yellow-hover">
                  درخواست بازدید رایگان
                </button>
                <button onClick={() => navigate(ROUTES.solutions)} className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-brand-graphite transition hover:border-brand-yellow">
                  راهکارها بر اساس محیط
                </button>
              </div>
            </div>
            <div className="relative lg:col-span-4">
              <img src={IMG.controlDesk} alt="اتاق کنترل" className="h-full min-h-40 w-full object-cover" />
              <span className="absolute bottom-3 right-3 rounded-md bg-brand-graphite/85 px-2 py-1 font-mono text-[10px] text-brand-yellow" dir="ltr">
                ENGINEERING DESK
              </span>
            </div>
          </div>
          <p className="mt-8 flex items-center justify-center gap-1.5 text-xs text-brand-steel">
            <ChevronRight className="h-3.5 w-3.5" /> با Ctrl/⌘ + K در همه صفحات، سریع به این صفحه دسترسی دارید.
          </p>
        </div>
      </section>
    </>
  );
}
