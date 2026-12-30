import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AlertTriangle, ArrowLeft, Camera, Layers, MapPin, Ruler, ShoppingCart, Wallet } from "lucide-react";
import { cn } from "@/utils/cn";
import { toFa, toman } from "@/lib/format";
import { ROUTES } from "@/lib/nav";
import { pickPackage } from "@/lib/pkgBus";
import { FINDER_MAP, IMG, PACKAGES, SOLUTIONS } from "@/data/catalog";
import { useShop } from "@/store/shop";
import { ActionLink, Chip, Img, MaskedHeading, PageHero, Reveal, SectionKicker } from "@/components/ui";

export default function Solutions() {
  const navigate = useNavigate();
  const { addToCart, pushToast } = useShop();
  const [active, setActive] = useState(SOLUTIONS[0].id);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: [0.1, 0.4, 0.8] },
    );
    Object.values(sectionRefs.current).forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const totals = useMemo(() => {
    const from = Math.min(...SOLUTIONS.map((s) => s.budgetFrom));
    return { from, count: SOLUTIONS.length, cameras: SOLUTIONS.reduce((acc, s) => acc + s.kit[0].value.length, 0) };
  }, []);

  return (
    <>
      <PageHero
        index="04"
        kicker="Solutions by environment"
        title={["راهکارهای نظارتی", <span key="y" className="text-brand-yellow">بر اساس محیط شما</span>]}
        lead="هر فضا آسیب‌پذیری خودش را دارد. در این صفحه برای هفت محیط پرکاربرد، نقاط کور رایج، تجهیزات پیشنهادی، چیدمان دوربین و بازه هزینه را مهندسی کرده‌ایم."
        bullets={[
          { k: "SOLUTIONS", v: `${toFa(totals.count)} محیط` },
          { k: "FROM", v: toman(totals.from).replace(" تومان", "") },
          { k: "WARRANTY", v: "۳۶ ماه" },
          { k: "SURVEY", v: "رایگان" },
        ]}
        image={IMG.controlTeam}
      />

      <section className="bg-white py-14 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* sticky index */}
          <aside className="lg:col-span-4">
            <div className="sticky top-32">
              <SectionKicker>فهرست محیط‌ها</SectionKicker>
              <MaskedHeading lines={["کدام فضا مالک شماست؟"]} className="mt-2 text-xl font-black text-brand-graphite sm:text-2xl" />
              <ol className="mt-6 space-y-1.5">
                {SOLUTIONS.map((s, i) => {
                  const on = active === s.id;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={(e) => {
                          e.preventDefault();
                          sectionRefs.current[s.id]?.scrollIntoView({ behavior: "smooth", block: "start" });
                        }}
                        className={cn(
                          "group flex items-center justify-between gap-3 rounded-xl border p-3 text-sm transition-all duration-300",
                          on ? "border-brand-yellow bg-brand-graphite text-white" : "border-gray-200 bg-white text-brand-graphite hover:border-brand-steel/50 hover:bg-brand-light",
                        )}
                      >
                        <span className="flex items-center gap-3">
                          <span className={cn("font-mono text-[11px]", on ? "text-brand-yellow" : "text-brand-steel")} dir="ltr">
                            {String(i + 1).padStart(2, "0")}
                          </span>
                          {s.title.replace("دوربین مداربسته ", "")}
                        </span>
                        <ArrowLeft className={cn("h-4 w-4 transition-transform", on ? "text-brand-yellow group-hover:-translate-x-1" : "text-brand-steel")} />
                      </a>
                    </li>
                  );
                })}
              </ol>
              <div className="mt-5 rounded-2xl border border-dashed border-brand-yellow/60 bg-brand-yellow/5 p-4">
                <p className="text-xs leading-6 text-brand-graphite">
                  مطمئن نیستید کدام پکیج مناسب است؟ سیستم‌یاب سریع در پایین همین صفحه، در ۱۰ ثانیه پیشنهاد می‌دهد.
                </p>
              </div>
            </div>
          </aside>

          {/* detail stack */}
          <div className="space-y-16 lg:col-span-8">
            {SOLUTIONS.map((s, i) => {
              const pkg = PACKAGES.find((p) => p.id === FINDER_MAP[s.id]?.pkgId) ?? PACKAGES.find((p) => p.cat === s.pkgCat)!;
              return (
                <Reveal key={s.id} delay={60}>
                  <article
                    id={s.id}
                    ref={(el) => {
                      sectionRefs.current[s.id] = el;
                    }}
                    className="scroll-mt-32"
                  >
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs tracking-[0.2em] text-brand-steel uppercase" dir="ltr">
                        {`S/${String(i + 1).padStart(2, "0")}`}
                      </span>
                      <span className="h-px flex-1 bg-brand-mist" />
                      <Chip tone="dark">{s.en}</Chip>
                    </div>
                    <h2 className="mt-3 text-2xl font-black text-brand-graphite sm:text-3xl">{s.title}</h2>
                    <p className="mt-3 max-w-2xl text-sm leading-7 text-brand-steel">{s.intro}</p>

                    <div className="relative mt-6 overflow-hidden rounded-2xl shadow-industrial">
                      <Img src={s.image} alt={s.title} fallbackText={s.en} className="ken-burns h-56 w-full object-cover sm:h-72" />
                      <div className="absolute inset-0 bg-gradient-to-t from-brand-graphite/85 via-brand-graphite/25 to-transparent" />
                      <div className="absolute right-5 bottom-5 left-5 flex flex-wrap items-center gap-2">
                        {s.layout.map((l) => (
                          <span key={l} className="flex items-center gap-1.5 rounded-lg border border-white/15 bg-brand-graphite/80 px-2.5 py-1 text-[11px] font-bold text-white backdrop-blur">
                            <MapPin className="h-3 w-3 text-brand-yellow" /> {l}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-gray-200 bg-white p-5">
                        <h3 className="flex items-center gap-2 text-sm font-black text-brand-graphite">
                          <AlertTriangle className="h-4 w-4 text-brand-yellow" /> ریسک‌های رایج این محیط
                        </h3>
                        <ul className="mt-3 space-y-2.5 text-xs leading-6 text-brand-steel">
                          {s.risks.map((r) => (
                            <li key={r} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-steel/60" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="rounded-2xl border border-gray-200 bg-brand-light p-5">
                        <h3 className="flex items-center gap-2 text-sm font-black text-brand-graphite">
                          <Layers className="h-4 w-4 text-brand-yellow" /> ترکیب تجهیزات پیشنهادی
                        </h3>
                        <dl className="mt-3 space-y-2.5 text-xs">
                          {s.kit.map((k) => (
                            <div key={k.label} className="flex items-center justify-between gap-3 border-b border-gray-200/70 pb-2 last:border-0">
                              <dt className="text-brand-steel">{k.label}</dt>
                              <dd className="text-left font-bold text-brand-graphite">{k.value}</dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    </div>

                    <div className="mt-4 flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-4 shadow-sm sm:p-5 md:flex-row md:items-center md:justify-between lg:flex-col lg:items-stretch xl:flex-row xl:items-center xl:justify-between">
                      <div className="flex min-w-0 items-start gap-3 sm:items-center">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-yellow/15">
                          <Wallet aria-hidden="true" className="h-5 w-5 text-brand-yellow-hover" />
                        </span>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                            <span className="text-xs font-medium text-brand-steel">بودجه پیشنهادی از</span>
                            <strong className="tnum whitespace-nowrap text-base font-black text-brand-graphite sm:text-lg">
                              {toman(s.budgetFrom)}
                            </strong>
                          </div>
                          <p className="mt-0.5 text-xs leading-6 text-brand-steel">
                            پکیج مرتبط:{" "}
                            <span className="font-bold text-brand-graphite">{pkg.name}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex w-full flex-col gap-2 min-[360px]:flex-row md:w-auto md:shrink-0 md:items-center lg:w-full xl:w-auto xl:shrink-0">
                        <button
                          type="button"
                          onClick={() => {
                            addToCart({ id: pkg.id, title: pkg.name, price: pkg.price, kind: "package", meta: s.title });
                            pushToast(`«${pkg.name}» برای ${s.title} به سبد اضافه شد.`, "success");
                            pickPackage({ pkgId: pkg.id, cat: pkg.cat });
                          }}
                          className="inline-flex min-h-[44px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-brand-yellow px-4 py-2.5 text-xs font-extrabold whitespace-nowrap text-brand-graphite shadow-sm transition-[transform,background-color] duration-150 ease-out hover:bg-brand-yellow-hover active:scale-[0.97] md:flex-initial lg:flex-1 xl:flex-initial xl:text-sm"
                        >
                          <ShoppingCart aria-hidden="true" className="h-4 w-4 shrink-0" />
                          <span>افزودن پکیج به سبد</span>
                        </button>
                        <ActionLink
                          variant="outline"
                          onClick={() => navigate(ROUTES.packages)}
                          className="min-h-[44px] flex-1 px-4 py-2.5 text-xs whitespace-nowrap sm:min-h-[44px] md:flex-initial lg:flex-1 xl:flex-initial xl:text-sm"
                        >
                          جزئیات پکیج
                        </ActionLink>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------- overview comparison strip ------------------------- */}
      <section className="bg-arch-grid py-16 text-white lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal className="mb-10 max-w-2xl">
            <SectionKicker tone="light">مقایسه سریع هفت محیط</SectionKicker>
            <MaskedHeading lines={["یک نگاه، انتخاب سریع‌تر"]} className="mt-2 text-2xl font-black sm:text-3xl" />
          </Reveal>
          <div className="overflow-x-auto rounded-2xl border border-white/10">
            <table className="w-full min-w-[760px] text-right text-xs">
              <thead className="bg-brand-surface text-brand-yellow">
                <tr>
                  <th className="p-4 font-black">محیط</th>
                  <th className="p-4 font-black">تعداد دوربین</th>
                  <th className="p-4 font-black">نوع دوربین</th>
                  <th className="p-4 font-black">چالش اصلی</th>
                  <th className="p-4 font-black">بودجه شروع</th>
                </tr>
              </thead>
              <tbody>
                {SOLUTIONS.map((s, i) => (
                  <tr key={s.id} className={cn("border-t border-white/10 transition-colors hover:bg-white/5", i % 2 === 1 && "bg-white/[0.02]")}>
                    <td className="p-4 font-bold text-white">{s.title.replace("دوربین مداربسته ", "")}</td>
                    <td className="p-4 text-gray-300">{s.kit[0].value}</td>
                    <td className="p-4 text-gray-300">{s.kit[1].value}</td>
                    <td className="p-4 text-gray-400">{s.risks[0]}</td>
                    <td className="tnum p-4 font-black text-brand-yellow">{toman(s.budgetFrom)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-2">
              <Camera className="h-4 w-4 text-brand-yellow" /> انتخاب لنز اشتباه، مهم‌ترین دلیل نقاط کور است.
            </span>
            <span className="flex items-center gap-2">
              <Ruler className="h-4 w-4 text-brand-yellow" /> نقشه جانمایی قبل از خرید، رایگان انجام می‌شود.
            </span>
          </div>
        </div>
      </section>
    </>
  );
}
