"use client";

import Link from "next/link";
import { useState } from "react";

import { DIET_FILTER_KEYS, TAG_META, type MenuBundle, type MenuItem } from "@/data/menu";
import { formatPrice } from "@/i18n/format";
import { useI18n } from "@/i18n/I18nProvider";

type Props = {
  menu: MenuBundle;
  compact?: boolean;
  showFilters?: boolean;
  searchable?: boolean;
  /** Render every section one after another instead of tabs. */
  stacked?: boolean;
  id?: string;
};

const TONE_CLASS: Record<string, string> = {
  terracotta: "border-terracotta/45 text-terracotta",
  olive: "border-olive/45 text-olive",
  sage: "border-sage/60 text-[#4c5a3c]",
  clay: "border-clay/40 text-clay",
  bark: "border-bark/40 text-bark",
};

function TagPills({ item, labelFor }: { item: MenuItem; labelFor: (key: string) => string }) {
  if (!item.tags?.length) return null;
  return (
    <span className="ms-2 inline-flex flex-wrap items-center gap-1 align-middle">
      {item.tags.map((tag) => {
        const meta = TAG_META[tag];
        if (!meta) return null;
        return (
          <span key={tag} className={`tag ${TONE_CLASS[meta.tone] ?? TONE_CLASS.clay}`} title={labelFor(tag)}>
            {meta.short}
          </span>
        );
      })}
    </span>
  );
}

function MenuList({ items, locale, labelFor }: { items: MenuItem[]; locale: "en" | "fa"; labelFor: (key: string) => string }) {
  const { t } = useI18n();
  return (
    <ul className="divide-y divide-clay/12">
      {items.map((item) => (
        <li key={item.slug} className="-mx-3 rounded-lg px-3 py-5 transition-colors first:pt-0 last:pb-0 hover:bg-parchment/45">
          <div className="flex items-baseline gap-2">
            <h4 className="font-display text-[1.1rem] font-semibold tracking-tight text-ink">
              {item.name}
              {item.signature && (
                <span className="ms-2 align-middle text-[0.6rem] font-bold text-brass">{t("menu.chefFavourite")}</span>
              )}
            </h4>
            <span className="dotted-leader" aria-hidden="true" />
            <span className="shrink-0 font-display text-[1.02rem] font-medium text-terracotta" dir={locale === "fa" ? "rtl" : "ltr"}>
              {formatPrice(item.priceCents, locale)}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-start gap-x-2">
            <p className="max-w-xl text-[0.92rem] leading-relaxed text-ink/70">{item.description}</p>
            <span className="mt-0.5">
              <TagPills item={item} labelFor={labelFor} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function DietLegend({ tone = "light" }: { tone?: "light" | "dark" }) {
  const { t } = useI18n();
  const keys = ["vegetarian", "vegan", "gluten-free", "spicy", "nut"];

  return (
    <ul
      className={`flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.68rem] font-bold ${
        tone === "dark" ? "text-cream/60" : "text-clay"
      }`}
    >
      {keys.map((key) => (
        <li key={key} className="flex items-center gap-1.5">
          <span className={`tag ${tone === "dark" ? "border-cream/35 text-cream/85" : "border-clay/40 text-clay"}`}>
            {TAG_META[key].short}
          </span>
          {t(`menu.legend.${key}`)}
        </li>
      ))}
    </ul>
  );
}

export function MenuPreview({ menu, compact = false, showFilters = true, searchable = true, stacked = false, id }: Props) {
  const { t, locale } = useI18n();
  const [active, setActive] = useState(menu[0]?.slug ?? "");
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const labelFor = (key: string) => t(`menu.legend.${key}`);
  const matches = (item: MenuItem) => filter === "all" || (item.tags ?? []).includes(filter);
  const q = query.trim().toLowerCase();
  const byQuery = (item: MenuItem) =>
    !q || item.name.toLowerCase().includes(q) || item.description.toLowerCase().includes(q);

  const filterLabel = (key: string) =>
    key === "all" ? t("menu.filtersAll") : t(`menu.legend.${key}`);

  const visible = menu
    .map((section) => ({
      ...section,
      items: section.items.filter((item) => matches(item) && byQuery(item)),
    }))
    .filter((section) => section.items.length > 0);

  const section = menu.find((s) => s.slug === active) ?? menu[0];
  const sectionItems = (section?.items ?? []).filter((item) => matches(item) && byQuery(item));

  const body =
    q || stacked
      ? visible.map((s) => (
          <div key={s.slug} id={`section-${s.slug}`} className="mb-12 scroll-mt-28">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{s.title}</h3>
              <p className="max-w-md text-sm italic text-clay">{s.blurb}</p>
            </div>
            <div className="rule my-5" />
            <MenuList items={s.items} locale={locale} labelFor={labelFor} />
          </div>
        ))
      : section && (
          <div>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{section.title}</h3>
              <p className="text-sm italic text-clay">{section.blurb}</p>
            </div>
            <div className="rule my-5" />
            {sectionItems.length > 0 ? (
              <MenuList items={sectionItems} locale={locale} labelFor={labelFor} />
            ) : (
              <p className="py-8 text-center text-sm text-ink/60">{t("menu.empty")}</p>
            )}
          </div>
        );

  return (
    <div id={id}>
      {menu.length === 0 && (
        <p className="rounded-2xl border border-dashed border-clay/40 bg-parchment/60 px-5 py-10 text-center text-sm text-ink/60">
          {t("menu.emptyMenu")}
        </p>
      )}

      {showFilters && (
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {DIET_FILTER_KEYS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`shrink-0 rounded-full border px-4 py-2 text-[0.76rem] font-bold transition-all duration-300 ${
                  filter === f
                    ? "border-terracotta bg-terracotta text-cream shadow-[0_10px_22px_-14px_rgba(192,90,52,1)]"
                    : "border-clay/30 text-ink/70 hover:border-clay/60 hover:text-ink"
                }`}
              >
                {filterLabel(f)}
              </button>
            ))}
          </div>

          {searchable && (
            <label className="relative block lg:w-72">
              <span className="sr-only">{t("menu.searchPlaceholder")}</span>
              <svg
                viewBox="0 0 24 24"
                className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-clay/70"
                fill="none"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
                <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("menu.searchPlaceholder")}
                className="field !ps-10"
              />
            </label>
          )}
        </div>
      )}

      {!q && !stacked && (
        <div className="no-scrollbar -mx-1 mb-7 flex gap-2 overflow-x-auto px-1 pb-1">
          {menu.map((s) => (
            <button
              key={s.slug}
              type="button"
              onClick={() => setActive(s.slug)}
              aria-pressed={active === s.slug}
              className={`flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 font-display text-[0.96rem] transition-all duration-300 ${
                active === s.slug
                  ? "border-espresso bg-espresso text-cream"
                  : "border-clay/25 bg-transparent text-ink/75 hover:border-clay/60 hover:text-ink"
              }`}
            >
              {s.title}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold ${
                  active === s.slug ? "bg-cream/15 text-cream/80" : "bg-clay/10 text-clay"
                }`}
              >
                {s.items.length}
              </span>
            </button>
          ))}
        </div>
      )}

      <div key={`${active}-${filter}-${query}`}>{body}</div>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-clay/20 pt-7 sm:flex-row sm:items-center">
        <DietLegend />
        {!compact && (
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-[0.8rem] font-bold text-terracotta transition-colors hover:text-ember"
          >
            {t("menu.viewFull")}
            <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
              <path d="M5 12h13m-5.5-6L19 12l-6.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}
