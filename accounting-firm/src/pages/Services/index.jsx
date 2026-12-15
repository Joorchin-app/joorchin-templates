import { useMemo } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, ArrowLeft, Check } from "lucide-react";
import { useEntityList } from "@/api/hooks";
import SeoHead from "@/seo/SeoHead";
import { useSite } from "@/site/i18n/useSite";
import { useCopy } from "@/site/dictionary";
import { managedImage, labelOf } from "@/site/prose";
import Reveal from "@/components/firm/Reveal";
import ConsultationCtaBand from "@/components/firm/ConsultationCtaBand";
import {
  ErrorNotice,
  EmptyNotice,
  RowsSkeleton,
} from "@/components/firm/DataStates";
import { cn } from "@/lib/utils";

const CATEGORIES = ["all", "bookkeeping", "tax", "advisory", "audit", "payroll"];

const RETAINER_TIERS = {
  en: [
    {
      name: "Essential Ledger",
      audience: "Independent operators & early LLCs",
      price: 650,
      cadence: "Monthly close by day 12",
      features: [
        "Bank & card reconciliations",
        "Monthly P&L and balance sheet",
        "Annual tax workpaper bundle",
      ],
      serviceSlug: "monthly-bookkeeping-close",
    },
    {
      name: "Growth Close & Tax",
      audience: "Scaling teams with payroll & multi-state nexus",
      price: 1650,
      cadence: "Monthly close by day 7 + quarterly tax call",
      features: [
        "Accrual accounting & deferred revenue schedules",
        "Quarterly tax projections & federal/state filing",
        "Payroll reconciliation & compliance review",
      ],
      serviceSlug: "business-tax-strategy",
    },
    {
      name: "Fractional CFO & Audit Ready",
      audience: "Funded startups & multi-entity operating groups",
      price: 3400,
      cadence: "Bi-weekly cash review + board package",
      features: [
        "13-week rolling cash-flow & runway modeling",
        "Budget-versus-actual variance briefings",
        "Investor data room & external audit coordination",
      ],
      serviceSlug: "fractional-cfo-advisory",
    },
  ],
  fa: [
    {
      name: "بسته پایه دفاتر",
      audience: "کسب‌وکارهای کوچک و مشاوران مستقل",
      price: 650,
      cadence: "بستن ماهانه تا روز دوازدهم",
      features: [
        "مغایرت‌گیری کامل حساب‌های بانکی",
        "گزارش ماهانه سود و زیان و ترازنامه",
        "بسته اسناد آماده تنظیم اظهارنامه سالانه",
      ],
      serviceSlug: "monthly-bookkeeping-close",
    },
    {
      name: "بسته رشد و مالیات",
      audience: "تیم‌های در حال رشد با پرسنل و فروش بالا",
      price: 1650,
      cadence: "بستن ماهانه تا روز هفتم + جلسه فصلی مالیات",
      features: [
        "حسابداری تعهدی و جدول درآمدهای انتقالی",
        "برآورد فصلی مالیات و تنظیم اظهارنامه‌ها",
        "کنترل لیست حقوق، بیمه و تکالیف قانونی",
      ],
      serviceSlug: "business-tax-strategy",
    },
    {
      name: "بسته مدیر مالی و آمادگی حسابرسی",
      audience: "استارتاپ‌های سرمایه‌پذیر و هلدینگ‌ها",
      price: 3400,
      cadence: "بازبینی نقدینگی دوهفتگی + بسته هیئت‌مدیره",
      features: [
        "مدل جریان نقدی ۱۳ هفته‌ای و سناریوهای نقدینگی",
        "تحلیل انحراف بودجه و حاشیه سود",
        "آماده‌سازی اتاق داده سرمایه‌گذاران و هماهنگی حسابرسی",
      ],
      serviceSlug: "fractional-cfo-advisory",
    },
  ],
};

export default function ServicesIndex() {
  const { lang, isRtl, pick, pickList, formatMoney } = useSite();
  const t = useCopy(lang);
  const Arrow = isRtl ? ArrowLeft : ArrowRight;
  const [searchParams, setSearchParams] = useSearchParams();

  const activeCategory = CATEGORIES.includes(searchParams.get("category") || "")
    ? searchParams.get("category")
    : "all";

  const servicesQuery = useEntityList("service", {
    filter: { published: true },
    sort: "sortOrder",
    limit: 50,
  });

  const filteredServices = useMemo(() => {
    const rows = servicesQuery.data ?? [];
    if (activeCategory === "all") return rows;
    return rows.filter((s) => s.category === activeCategory);
  }, [servicesQuery.data, activeCategory]);

  const headerImg = managedImage("serviceAudit", "card0", { width: 1100, format: "webp" });
  const tiers = RETAINER_TIERS[lang] ?? RETAINER_TIERS.en;

  const setCategory = (cat) => {
    if (cat === "all") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ category: cat }, { replace: true });
    }
  };

  return (
    <main>
      <SeoHead
        title={t.servicesPage.seoTitle}
        description={t.servicesPage.seoDesc}
        ogImage={headerImg.src}
      />

      {/* Split Editorial Practice Header */}
      <section className="border-b border-border py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                {t.nav.services}
              </p>
              <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                {t.servicesPage.headline}
              </h1>
              <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
                {t.servicesPage.lead}
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-xl border border-border bg-subtle">
                <img
                  src={headerImg.src}
                  alt={t.servicesPage.headline}
                  fetchPriority="high"
                  className="aspect-[16/9] w-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* URL-synced category filter bar */}
          <div
            role="tablist"
            aria-label={t.nav.services}
            className="mt-12 flex flex-wrap gap-2 border-t border-border pt-7"
          >
            {CATEGORIES.map((cat) => {
              const selected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className={cn(
                    "pressable cursor-pointer rounded-lg px-3.5 py-2 text-sm font-medium transition-colors",
                    selected
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:bg-subtle hover:text-foreground",
                  )}
                >
                  {labelOf(t.categories, cat)}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Architectural Dossier Service Rows */}
      <section className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {servicesQuery.isLoading ? (
            <RowsSkeleton count={5} />
          ) : servicesQuery.isError ? (
            <ErrorNotice error={servicesQuery.error} onRetry={servicesQuery.refetch} />
          ) : filteredServices.length === 0 ? (
            <EmptyNotice
              title={t.states.emptyServices}
              hint={t.states.emptyServicesHint}
            />
          ) : (
            <div className="divide-y divide-border border-b border-border">
              {filteredServices.map((service, idx) => {
                const deliverables = pickList(service, "deliverables").slice(0, 3);
                const img = managedImage(service.imageKey, "card0", { width: 800, format: "webp" });

                return (
                  <Reveal key={service.id || service.slug} delayMs={idx * 35}>
                    <article className="grid grid-cols-1 gap-8 py-12 first:pt-2 lg:grid-cols-12 lg:items-start">
                      {/* Left metadata column */}
                      <div className="space-y-3 lg:col-span-3">
                        <span className="inline-block text-xs font-semibold uppercase tracking-[0.1em] text-primary">
                          {labelOf(t.categories, service.category)}
                        </span>
                        {Number(service.startingPriceUsd) > 0 && (
                          <div>
                            <span className="block text-xs text-muted-foreground">
                              {t.servicesPage.startingFrom}
                            </span>
                            <span className="font-mono text-lg font-semibold text-foreground tabular-nums">
                              {formatMoney(service.startingPriceUsd)}
                            </span>
                          </div>
                        )}
                        {pick(service, "turnaround") && (
                          <p className="text-xs text-muted-foreground">
                            {pick(service, "turnaround")}
                          </p>
                        )}
                      </div>

                      {/* Middle editorial description & deliverables */}
                      <div className="space-y-5 lg:col-span-5">
                        <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                          <Link
                            to={`/services/${service.slug}`}
                            className="transition-colors hover:text-primary"
                          >
                            {pick(service, "title")}
                          </Link>
                        </h2>
                        <p className="text-base leading-relaxed text-muted-foreground">
                          {pick(service, "summary")}
                        </p>
                        {deliverables.length > 0 && (
                          <ul className="space-y-2 pt-1">
                            {deliverables.map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2.5 text-sm text-foreground"
                              >
                                <Check
                                  className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                                  strokeWidth={1.75}
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                        <div className="flex flex-wrap items-center gap-4 pt-2">
                          <Link
                            to={`/services/${service.slug}`}
                            className="pressable inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground hover:opacity-92"
                          >
                            <span>{t.servicesPage.viewDetails}</span>
                            <Arrow className="h-4 w-4" strokeWidth={1.5} aria-hidden="true" />
                          </Link>
                          <Link
                            to={`/contact?service=${encodeURIComponent(service.slug)}`}
                            className="text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                          >
                            {t.servicesPage.requestThisService}
                          </Link>
                        </div>
                      </div>

                      {/* Right framed visual */}
                      <div className="lg:col-span-4">
                        <Link
                          to={`/services/${service.slug}`}
                          className="block overflow-hidden rounded-xl border border-border bg-subtle"
                        >
                          <img
                            src={img.src}
                            alt={pick(service, "title")}
                            loading="lazy"
                            className="aspect-[16/10] w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                          />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* Illustrative Monthly Retainer Comparison Ledger */}
      <section
        className="border-t border-border py-20 sm:py-24"
        style={{ backgroundColor: "var(--surface-tint)" }}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-2xl space-y-2">
            <h2 className="text-3xl font-semibold tracking-tight text-foreground">
              {t.servicesPage.packagesHeading}
            </h2>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {t.servicesPage.packagesCaption}
            </p>
          </div>

          <div className="overflow-x-auto rounded-xl border border-border bg-card">
            <table className="w-full min-w-[680px] border-collapse text-start text-sm">
              <thead>
                <tr className="border-b border-border bg-subtle/60 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  <th className="px-6 py-4 text-start">{lang === "fa" ? "سطح همکاری" : "Tier"}</th>
                  <th className="px-6 py-4 text-start">{t.servicesPage.cadenceLabel}</th>
                  <th className="px-6 py-4 text-start">{t.servicesPage.deliverablesLabel}</th>
                  <th className="px-6 py-4 text-end">{t.servicesPage.startingFrom}</th>
                  <th className="px-6 py-4 text-end">{lang === "fa" ? "اقدام" : "Action"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {tiers.map((tier) => (
                  <tr key={tier.name} className="align-top transition-colors hover:bg-subtle/30">
                    <td className="px-6 py-5">
                      <div className="font-semibold text-foreground">{tier.name}</div>
                      <div className="mt-1 text-xs text-muted-foreground">{tier.audience}</div>
                    </td>
                    <td className="px-6 py-5 text-muted-foreground">{tier.cadence}</td>
                    <td className="px-6 py-5">
                      <ul className="space-y-1.5">
                        {tier.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-foreground">
                            <Check
                              className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"
                              strokeWidth={1.75}
                              aria-hidden="true"
                            />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </td>
                    <td className="px-6 py-5 text-end font-mono font-semibold text-foreground tabular-nums">
                      {formatMoney(tier.price)}/mo
                    </td>
                    <td className="px-6 py-5 text-end">
                      <Link
                        to={`/contact?service=${encodeURIComponent(tier.serviceSlug)}`}
                        className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-primary underline-offset-4 hover:underline"
                      >
                        <span>{t.servicesPage.askPackage}</span>
                        <Arrow className="h-3.5 w-3.5" strokeWidth={1.5} aria-hidden="true" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <ConsultationCtaBand />
    </main>
  );
}
