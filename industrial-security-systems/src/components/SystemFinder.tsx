import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ScanSearch, SlidersHorizontal } from "lucide-react";
import { FINDER_AREAS, FINDER_COUNTS, FINDER_ENVS, FINDER_MAP, PACKAGES, type PackageCat } from "@/data/catalog";
import { ROUTES, scrollToId } from "@/lib/nav";
import { pickPackage } from "@/lib/pkgBus";
import { toFa, toman } from "@/lib/format";
import { useShop } from "@/store/shop";
import { cn } from "@/utils/cn";

/** Quick system finder: 3 selects → engineered package recommendation. */
export default function SystemFinder({ compact = false }: { compact?: boolean }) {
  const navigate = useNavigate();
  const { addToCart, pushToast } = useShop();
  const [env, setEnv] = useState("shop");
  const [area, setArea] = useState("medium");
  const [count, setCount] = useState("4");
  const [result, setResult] = useState<{ pkgId: string; cat: PackageCat; name: string; note: string; price: number } | null>(null);

  function resolve(): { pkgId: string; cat: PackageCat } {
    const base = FINDER_MAP[env] ?? FINDER_MAP.shop;
    let pkgId = base.pkgId;
    if (env === "home" && count !== "2") pkgId = count === "4" ? "pkg-garden" : "pkg-office";
    if (env === "shop" && (count === "8" || count === "16")) pkgId = "pkg-office";
    if (env === "factory" && (count === "2" || count === "4")) pkgId = "pkg-office";
    if (area === "xlarge" && pkgId !== "pkg-factory") pkgId = "pkg-factory";
    return { pkgId, cat: base.cat };
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const { pkgId, cat } = resolve();
    const pkg = PACKAGES.find((p) => p.id === pkgId)!;
    setResult({ pkgId, cat, name: pkg.name, note: FINDER_MAP[env].note, price: pkg.price });
    pickPackage({ pkgId, cat });
    const section = document.getElementById("packages");
    if (section) scrollToId("packages", 110);
    else {
      navigate(ROUTES.packages);
      window.setTimeout(() => pickPackage({ pkgId, cat }), 400);
    }
    pushToast(`پکیج «${pkg.name}» برای ${FINDER_ENVS.find((x) => x.value === env)?.label} انتخاب شد.`, "success");
  }

  return (
    <div className={cn("rounded-2xl border border-brand-yellow bg-brand-graphite p-5 shadow-2xl sm:p-7", compact && "sm:p-5")}>
      <div className="mb-5 flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-yellow/15 text-brand-yellow">
            <SlidersHorizontal className="h-5 w-5" />
          </div>
          <h3 className="text-base font-bold text-white sm:text-lg">سیستم‌یاب سریع؛ مناسب‌ترین تجهیزات برای شما</h3>
        </div>
        <span className="text-xs text-gray-400">در کمتر از ۱۰ ثانیه پکیج پیشنهادی خود را بیابید</span>
      </div>

      <form onSubmit={submit} className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        <label className="block">
          <span className="mb-1.5 block text-xs text-gray-400">نوع کاربری</span>
          <select
            value={env}
            onChange={(e) => setEnv(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-brand-surface px-3.5 py-3 text-sm text-white transition focus:border-brand-yellow focus:outline-none"
          >
            {FINDER_ENVS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-gray-400">مساحت فضا (مترمربع)</span>
          <select
            value={area}
            onChange={(e) => setArea(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-brand-surface px-3.5 py-3 text-sm text-white transition focus:border-brand-yellow focus:outline-none"
          >
            {FINDER_AREAS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs text-gray-400">تعداد دوربین مورد نیاز</span>
          <select
            value={count}
            onChange={(e) => setCount(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-brand-surface px-3.5 py-3 text-sm text-white transition focus:border-brand-yellow focus:outline-none"
          >
            {FINDER_COUNTS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <div className="flex items-end">
          <button
            type="submit"
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-yellow px-5 py-3 text-sm font-extrabold text-brand-graphite shadow-sm transition hover:bg-brand-yellow-hover"
          >
            <ScanSearch className="h-4 w-4" strokeWidth={2.5} />
            <span>جستجوی راهکار</span>
          </button>
        </div>
      </form>

      <div
        className={cn(
          "mt-4 overflow-hidden rounded-xl border border-brand-yellow/40 bg-brand-surface transition-all duration-500",
          result ? "max-h-52 opacity-100" : "max-h-0 border-transparent opacity-0",
        )}
      >
        {result && (
          <div className="flex flex-col items-start justify-between gap-3 p-3.5 sm:flex-row sm:items-center">
            <p className="text-sm text-gray-200">
              پیشنهاد مهندسی برای <strong className="text-brand-yellow">{toFa(count)} دوربین</strong> در{" "}
              <strong className="text-brand-yellow">{FINDER_ENVS.find((x) => x.value === env)?.label}</strong>:{" "}
              <strong className="text-white">{result.name}</strong>
              <span className="mt-1 block text-xs text-gray-400">{result.note} — {toman(result.price)}</span>
            </p>
            <div className="flex shrink-0 items-center gap-2">
              <button
                onClick={() => {
                  addToCart({ id: result.pkgId, title: result.name, price: result.price, kind: "package" });
                  pushToast(`«${result.name}» به سبد خرید اضافه شد.`, "success");
                }}
                className="rounded-lg bg-brand-yellow px-3 py-2 text-xs font-bold text-brand-graphite transition hover:bg-brand-yellow-hover"
              >
                افزودن پکیج به سبد
              </button>
              <button onClick={() => scrollToId("packages", 110)} className="flex items-center gap-1 text-xs font-bold text-brand-yellow hover:underline">
                مشاهده در پکیج‌ها
                <ArrowLeft className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
