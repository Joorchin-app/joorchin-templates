import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Battery, Check, GitCompareArrows, HardDrive, Radio, ShieldCheck, ShoppingCart, Star, Truck, Zap } from "lucide-react";
import { cn } from "@/utils/cn";
import { faNumber, isLtrTechnical, toFa, toman } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { usePackagePicker } from "@/lib/pkgBus";
import { useShop } from "@/store/shop";
import { PACKAGES, type Package, type PackageCat, type Product } from "@/data/catalog";
import { Chip, Img } from "./ui";

/* ------------------------------ product card ----------------------------- */

export function ProductCard({
  product,
  dense = false,
  onCompare,
  compared = false,
}: {
  product: Product;
  dense?: boolean;
  onCompare?: () => void;
  compared?: boolean;
}) {
  const { addToCart, pushToast } = useShop();
  const off = product.oldPrice ? Math.round((1 - product.price / product.oldPrice) * 100) : 0;

  return (
    <article className="card-lift group flex h-full flex-col justify-between rounded-2xl border border-gray-200 bg-white p-4 transition-[transform,border-color,box-shadow] duration-200 ease-out">
      <div>
        <Link
          to={`${ROUTES.products}/${product.id}`}
          className="relative mb-4 flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-[#F8F9FA] p-3 sm:aspect-square sm:p-4"
        >
          {product.badge && (
            <span
              dir={isLtrTechnical(product.badge) ? "ltr" : undefined}
              className="absolute top-3 right-3 z-10 rounded-md bg-brand-yellow px-2 py-0.5 text-[11px] font-black text-brand-graphite"
            >
              {product.badge}
            </span>
          )}
          <span
            className={cn(
              "absolute top-3 left-3 z-10 rounded-md px-2 py-0.5 text-[11px] font-bold",
              product.stock === "in" && "bg-emerald-50 text-emerald-700",
              product.stock === "low" && "bg-amber-50 text-amber-700",
              product.stock === "order" && "bg-gray-100 text-brand-steel",
            )}
          >
            {product.stock === "in" ? "موجود" : product.stock === "low" ? "تعداد محدود" : "سفارشی ۷ روزه"}
          </span>
          <Img
            src={product.image}
            alt={product.name}
            fallbackText={product.form}
            className="card-img-zoom h-full w-full rounded-lg object-cover transition-transform duration-300 ease-out"
          />
          <span className="absolute bottom-3 left-3 font-mono text-[10px] tracking-wider text-brand-steel/80 opacity-0 transition-opacity duration-200 group-hover:opacity-100" dir="ltr">
            {product.id}
          </span>
        </Link>

        <div className="mb-1.5 flex items-center justify-between gap-2 text-xs text-brand-steel">
          <span className="truncate">{product.brand}</span>
          <span className="flex shrink-0 items-center gap-1 font-bold text-amber-600">
            <Star aria-hidden="true" className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {toFa(product.rating.toFixed(1))}
            <span className="font-normal text-brand-steel">({toFa(product.reviews)})</span>
          </span>
        </div>
        <h3 className="min-h-[48px] text-sm leading-6 font-extrabold text-brand-graphite">
          <Link
            to={`${ROUTES.products}/${product.id}`}
            className="decoration-brand-yellow decoration-2 underline-offset-4 transition-colors hover:underline"
          >
            {product.name}
          </Link>
        </h3>
        {!dense && <p className="mt-2 text-xs leading-6 text-brand-steel">{product.summary}</p>}

        <div className="mt-3 flex flex-wrap gap-1.5">
          {product.features.map((f) => (
            <Chip key={f}>{f}</Chip>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-gray-100 pt-3">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="flex min-w-0 items-center gap-1.5 text-[11px] text-brand-steel">
            {product.oldPrice && (
              <>
                <span className="tnum truncate line-through">{faNumber(product.oldPrice)}</span>
                {off > 0 && (
                  <span className="shrink-0 rounded bg-brand-yellow/25 px-1.5 py-0.5 text-[10px] font-black text-brand-graphite">
                    {toFa(off)}٪
                  </span>
                )}
              </>
            )}
          </span>
          <span className="tnum shrink-0 whitespace-nowrap text-base font-black text-brand-graphite">
            {faNumber(product.price)} <span className="text-[11px] font-medium text-brand-steel">تومان</span>
          </span>
        </div>
        <div className="flex items-stretch gap-2">
          <button
            type="button"
            onClick={() => {
              addToCart({ id: product.id, title: product.name, price: product.price, kind: "product", meta: product.brand });
              pushToast(`«${product.name}» به سبد خرید اضافه شد.`, "success");
            }}
            className="flex h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-brand-yellow px-3 text-xs font-bold text-brand-graphite transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.97] sm:h-[42px] sm:text-sm"
          >
            <ShoppingCart aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>افزودن به سبد خرید</span>
          </button>
          {onCompare && (
            <button
              type="button"
              onClick={onCompare}
              aria-pressed={compared}
              aria-label={compared ? `حذف «${product.name}» از مقایسه` : `افزودن «${product.name}» به مقایسه`}
              title={compared ? "در حال مقایسه" : "افزودن به مقایسه"}
              className={cn(
                "flex h-[44px] w-11 shrink-0 cursor-pointer items-center justify-center rounded-xl border transition-[transform,border-color,background-color,color] duration-150 ease-out active:scale-[0.95] sm:h-[42px] sm:w-10",
                compared
                  ? "border-brand-yellow bg-brand-yellow/20 text-brand-graphite"
                  : "border-gray-200 bg-white text-brand-steel hover:border-brand-graphite hover:text-brand-graphite",
              )}
            >
              <GitCompareArrows aria-hidden="true" className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

/* ------------------------------ package card ----------------------------- */

export function PackageCard({ pkg }: { pkg: Package }) {
  const { addToCart, pushToast } = useShop();
  return (
    <div
      id={pkg.id}
      data-pkg-card
      className={cn(
        "pkg-card relative flex flex-col justify-between rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-industrial",
        pkg.popular ? "border-2 border-brand-yellow shadow-industrial" : "border-gray-200 hover:border-brand-graphite/40",
      )}
    >
      {pkg.popular && (
        <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-yellow px-4 py-1 text-xs font-black text-brand-graphite shadow-sm">
          پیشنهاد ویژه و پرفروش
        </span>
      )}
      <div>
        <div className={cn("mb-3 flex items-center justify-between", pkg.popular && "mt-1")}>
          <span className={cn("rounded-md px-2.5 py-1 text-xs font-bold", pkg.popular ? "bg-brand-yellow/20 text-brand-graphite" : "bg-brand-light text-brand-steel")}>
            {pkg.tag}
          </span>
          <span className="text-xs font-extrabold text-brand-graphite">{pkg.cameras}</span>
        </div>
        <h3 className="text-lg font-black text-brand-graphite">{pkg.name}</h3>
        <p className="mt-1 text-xs text-brand-steel">{pkg.summary}</p>

        <ul className="mt-5 space-y-2.5 border-t border-gray-100 pt-4 text-xs text-brand-graphite sm:text-sm">
          {pkg.includes.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-yellow" />
              {line}
            </li>
          ))}
        </ul>

        <dl className="mt-4 grid grid-cols-2 gap-2 rounded-xl bg-brand-light p-3 text-[11px]">
          {[
            { icon: Radio, k: "ضبط", v: pkg.specs.recorder },
            { icon: HardDrive, k: "هارد", v: pkg.specs.storage },
            { icon: Battery, k: "دید در شب", v: pkg.specs.night },
            { icon: Truck, k: "پوشش", v: pkg.specs.coverage },
          ].map(({ icon: Icon, k, v }) => (
            <div key={k} className="flex items-start gap-1.5">
              <Icon className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-steel" />
              <span>
                <span className="block font-bold text-brand-graphite">{k}</span>
                <span className="text-brand-steel">{v}</span>
              </span>
            </div>
          ))}
        </dl>
      </div>

      <div className="mt-6 border-t border-gray-100 pt-4">
        <div className="mb-4 flex items-baseline justify-between">
          <span className="text-xs text-brand-steel">قیمت کل پکیج:</span>
          <span className="text-right">
            {pkg.oldPrice && <span className="tnum mb-0.5 block text-[11px] text-brand-steel line-through">{faNumber(pkg.oldPrice)}</span>}
            <span className="tnum text-xl font-black text-brand-graphite">
              {faNumber(pkg.price)} <span className="text-xs font-medium text-brand-steel">تومان</span>
            </span>
          </span>
        </div>
        {pkg.savings > 0 && (
          <p className="mb-3 flex items-center gap-1.5 rounded-lg bg-emerald-50 px-2.5 py-1.5 text-[11px] font-bold text-emerald-700">
            <Zap className="h-3.5 w-3.5" /> صرفه‌جویی {toman(pkg.savings)} نسبت به خرید تفکیکی
          </p>
        )}
        <div className="flex gap-2">
          <button
            onClick={() => {
              addToCart({ id: pkg.id, title: pkg.name, price: pkg.price, kind: "package", meta: pkg.cameras });
              pushToast(`«${pkg.name}» به سبد خرید اضافه شد.`, "success");
            }}
            className={cn(
              "flex-1 cursor-pointer rounded-xl py-3 text-sm font-extrabold transition-[transform,background-color] duration-200 active:scale-[0.97]",
              pkg.popular ? "bg-brand-graphite text-brand-yellow hover:bg-brand-surface" : "bg-brand-yellow text-brand-graphite hover:bg-brand-yellow-hover",
            )}
          >
            خرید پکیج / افزودن به سبد
          </button>
          <Link
            to={ROUTES.consultation}
            className="flex items-center justify-center rounded-xl border border-gray-300 px-3 text-[11px] font-bold text-brand-steel transition hover:border-brand-yellow hover:text-brand-graphite"
          >
            مشاوره
          </Link>
        </div>
      </div>
    </div>
  );
}

/* --------------------------- package grid + tabs -------------------------- */

const TABS: { key: PackageCat | "all"; label: string }[] = [
  { key: "all", label: `همه پکیج‌ها (${toFa(PACKAGES.length)})` },
  { key: "home", label: "منزل و باغ" },
  { key: "shop", label: "فروشگاه و کسب‌وکار" },
  { key: "office", label: "اداری و صنعتی" },
];

export function PackageGrid({ limit }: { limit?: number }) {
  const [tab, setTab] = useState<PackageCat | "all">("all");
  const [flash, setFlash] = useState<string | null>(null);

  const onPick = useCallback((detail: { pkgId: string; cat: PackageCat }) => {
    setTab("all");
    setFlash(detail.pkgId);
    window.setTimeout(() => {
      document.getElementById(detail.pkgId)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 60);
    window.setTimeout(() => setFlash(null), 2600);
  }, []);
  usePackagePicker(onPick);

  const visible = PACKAGES.filter((p) => tab === "all" || p.cat === tab).slice(0, limit ?? PACKAGES.length);

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-center gap-2">
        {TABS.map((t) => {
          const active = tab === t.key;
          return (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={cn(
                "rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm",
                active ? "bg-brand-graphite text-brand-yellow" : "bg-brand-light text-brand-graphite hover:bg-gray-200",
              )}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((pkg) => (
          <div key={pkg.id} className={cn(flash === pkg.id && "highlight-pulse rounded-2xl")}>
            <PackageCard pkg={pkg} />
          </div>
        ))}
      </div>
      {limit && PACKAGES.length > limit && (
        <div className="mt-10 flex justify-center">
          <Link
            to={ROUTES.packages}
            className="group inline-flex items-center gap-2 rounded-xl border border-gray-300 px-5 py-3 text-sm font-bold text-brand-graphite transition hover:border-brand-yellow hover:bg-brand-light"
          >
            مشاهده مقایسه کامل {toFa(PACKAGES.length)} پکیج
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
          </Link>
        </div>
      )}
    </div>
  );
}

/* ------------------------------- solution card ---------------------------- */

export function SolutionCard({
  solution,
  big = false,
}: {
  solution: { id: string; title: string; badge: string; image: string; intro: string; budgetFrom: number };
  big?: boolean;
}) {
  const { pushToast } = useShop();
  return (
    <div className={cn("group relative flex min-h-[270px] flex-col justify-between overflow-hidden rounded-2xl bg-brand-graphite p-6 shadow-industrial sm:min-h-[300px]", big && "sm:p-8")}>
      <Img
        src={solution.image}
        alt={solution.title}
        fallbackText="CCTV SOLUTION"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite/95 via-brand-graphite/65 to-brand-graphite/25" />
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="inline-flex items-center rounded-lg border border-white/15 bg-brand-graphite/85 px-3 py-1 text-xs font-bold text-brand-yellow backdrop-blur">
          {solution.badge}
        </span>
      </div>
      <div className="relative z-10 mt-8 max-w-lg">
        <h3 className={cn("font-black text-white", big ? "text-xl sm:text-2xl" : "text-lg sm:text-xl")}>{solution.title}</h3>
        <p className={cn("mt-2 leading-6 text-gray-200", big ? "text-sm" : "text-xs sm:text-sm")}>{solution.intro}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            onClick={() => pushToast(`کارشناسان برای «${solution.title}» با شما تماس می‌گیرند؛ یا پکیج مرتبط را ببینید.`, "info")}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-bold text-brand-graphite transition-[transform,background-color] duration-200 hover:bg-brand-yellow-hover active:scale-[0.97] sm:text-sm"
          >
            <span>مشاهده راهکارها</span>
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="tnum inline-flex items-center gap-1.5 text-[11px] font-semibold text-gray-200">
            <ShieldCheck className="h-3.5 w-3.5 text-brand-yellow" /> از {toman(solution.budgetFrom)}
          </span>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------- checklist ------------------------------- */

export function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={cn("space-y-2.5 text-sm text-brand-graphite", className)}>
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-brand-yellow/20 text-brand-graphite">
            <Check className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}
