"use client";

import Link from "next/link";
import { useState } from "react";

import { TAG_META, type MenuBundle, type MenuItem, type MenuSection } from "@/data/menu";
import { formatPrice } from "@/lib/hours";
import { getDict, num, type Locale } from "@/i18n/config";

type Props = {
  menu: MenuBundle;
  locale: Locale;
  compact?: boolean;
  showFilters?: boolean;
  searchable?: boolean;
  stacked?: boolean;
  id?: string;
};

const FILTER_KEYS = ["all", "vegetarian", "vegan", "gluten-free", "spicy"] as const;

export const itemName = (item: MenuItem, locale: Locale) =>
  locale === "fa" ? item.nameFa || item.name : item.name;

export const itemDescription = (item: MenuItem, locale: Locale) =>
  locale === "fa" ? item.descriptionFa || item.description : item.description;

export const sectionTitle = (section: MenuSection, locale: Locale) =>
  locale === "fa" ? section.titleFa || section.title : section.title;

export const sectionBlurb = (section: MenuSection, locale: Locale) =>
  locale === "fa" ? section.blurbFa || section.blurb : section.blurb;

function TagPills({ item }: { item: MenuItem }) {
  if (!item.tags?.length) return null;
  return (
    <span className="ms-2 inline-flex flex-wrap items-center gap-1 align-middle">
      {item.tags.map((tag) => {
        const meta = TAG_META[tag];
        if (!meta) return null;
        const tone =
          meta.tone === "terracotta"
            ? "border-terracotta/45 text-terracotta"
            : meta.tone === "olive"
              ? "border-olive/45 text-olive"
              : meta.tone === "sage"
                ? "border-sage/60 text-[#4c5a3c]"
                : "border-clay/40 text-clay";
        return (
          <span key={tag} className={`tag ${tone}`} title={meta.label}>
            {meta.short}
          </span>
        );
      })}
    </span>
  );
}

function matches(item: MenuItem, filter: string) {
  if (filter === "all") return true;
  return (item.tags ?? []).includes(filter);
}

export function DietLegend({ locale, tone = "light" }: { locale: Locale; tone?: "light" | "dark" }) {
  const dict = getDict(locale);
  const keys = ["vegetarian", "vegan", "gluten-free", "spicy", "nut"] as const;
  return (
    <ul
      className={`flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.68rem] font-bold uppercase tracking-[0.13em] ${
        tone === "dark" ? "text-cream/60" : "text-clay"
      }`}
    >
      {keys.map((key) => (
        <li key={key} className="flex items-center gap-1.5">
          <span className={`tag ${tone === "dark" ? "border-cream/35 text-cream/85" : "border-clay/40 text-clay"}`}>
            {TAG_META[key].short}
          </span>
          {dict.menu.tags[key]}
        </li>
      ))}
    </ul>
  );
}

function MenuList({ items, locale }: { items: MenuItem[]; locale: Locale }) {
  const dict = getDict(locale);
  return (
    <ul className="divide-y divide-clay/12">
      {items.map((item) => (
        <li key={item.slug} className="group -mx-3 rounded-lg px-3 py-5 transition-colors first:pt-0 last:pb-0 hover:bg-parchment/45">
          <div className="flex items-baseline gap-2">
            <h4 className="font-display text-[1.12rem] font-semibold tracking-tight text-ink">
              {itemName(item, locale)}
              {item.signature && (
                <span className="ms-2 align-middle text-[0.6rem] font-bold uppercase tracking-[0.14em] text-brass">
                  {dict.common.chefFavourite}
                </span>
              )}
            </h4>
            <span className="dotted-leader" aria-hidden="true" />
            <span className="shrink-0 font-display text-[1.05rem] font-medium tabular-nums text-terracotta">
              {formatPrice(item.priceCents, locale)}
            </span>
          </div>
          <div className="mt-1.5 flex flex-wrap items-start gap-x-2">
            <p className="max-w-xl text-[0.93rem] leading-relaxed text-ink/70">{itemDescription(item, locale)}</p>
            <span className="mt-0.5">
              <TagPills item={item} />
            </span>
          </div>
        </li>
      ))}
    </ul>
  );
}

export function MenuPreview({
  menu,
  locale,
  compact = false,
  showFilters = true,
  searchable = true,
  stacked = false,
  id,
}: Props) {
  const dict = getDict(locale);
  const [active, setActive] = useState(menu[0]?.slug ?? "");
  const [filter, setFilter] = useState<string>("all");
  const [query, setQuery] = useState("");

  const q = query.trim().toLowerCase();
  const haystack = (item: MenuItem) =>
    `${item.name} ${item.nameFa ?? ""} ${item.description} ${item.descriptionFa ?? ""}`.toLowerCase();

  const visible = menu
    .map((section) => ({
      ...section,
      items: section.items.filter(
        (item) => matches(item, filter) && (!q || haystack(item).includes(q) || sectionTitle(section, locale).includes(q)),
      ),
    }))
    .filter((section) => section.items.length > 0);

  const section = menu.find((s) => s.slug === active) ?? menu[0];
  const sectionItems = (section?.items ?? []).filter(
    (item) => matches(item, filter) && (!q || haystack(item).includes(q)),
  );

  const body =
    q || stacked ? (
      visible.map((s) => (
        <div key={s.slug} id={`section-${s.slug}`} className="mb-12 scroll-mt-28">
          <div className="flex flex-wrap items-baseline justify-between gap-3">
            <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.75rem]">{sectionTitle(s, locale)}</h3>
            <p className="max-w-md text-sm italic text-clay">{sectionBlurb(s, locale)}</p>
          </div>
          <div className="rule my-5" />
          <MenuList items={s.items} locale={locale} />
        </div>
      ))
    ) : section ? (
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <h3 className="font-display text-2xl font-semibold tracking-tight sm:text-[1.7rem]">{sectionTitle(section, locale)}</h3>
          <p className="max-w-md text-sm italic text-clay">{sectionBlurb(section, locale)}</p>
        </div>
        <div className="rule my-5" />
        {sectionItems.length > 0 ? (
          <MenuList items={sectionItems} locale={locale} />
        ) : (
          <p className="py-8 text-center text-sm text-ink/60">{dict.menu.noMatch}</p>
        )}
      </div>
    ) : null;

  return (
    <div id={id}>
      {menu.length === 0 && (
        <p className="rounded-2xl border border-dashed border-clay/40 bg-parchment/60 px-5 py-10 text-center text-sm text-ink/60">
          {dict.menu.empty}
        </p>
      )}

      {showFilters && (
        <div className="mb-7 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
            {FILTER_KEYS.map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setFilter(key)}
                aria-pressed={filter === key}
                className={`shrink-0 rounded-full border px-4 py-2 text-[0.74rem] font-bold uppercase tracking-[0.12em] transition-all duration-300 ${
                  filter === key
                    ? "border-terracotta bg-terracotta text-cream shadow-[0_10px_22px_-14px_rgba(192,90,52,1)]"
                    : "border-clay/30 text-ink/70 hover:border-clay/60 hover:text-ink"
                }`}
              >
                {dict.menu.filters[key]}
              </button>
            ))}
          </div>

          {searchable && (
            <label className="relative block lg:w-72">
              <span className="sr-only">{dict.menu.searchLabel}</span>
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
                placeholder={dict.menu.searchPh}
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
              className={`group flex shrink-0 items-center gap-2 rounded-full border px-4 py-2.5 font-display text-[0.98rem] transition-all duration-300 ${
                active === s.slug
                  ? "border-espresso bg-espresso text-cream"
                  : "border-clay/25 bg-transparent text-ink/75 hover:border-clay/60 hover:text-ink"
              }`}
            >
              {sectionTitle(s, locale)}
              <span
                className={`rounded-full px-1.5 py-0.5 text-[0.6rem] font-bold ${
                  active === s.slug ? "bg-cream/15 text-cream/80" : "bg-clay/10 text-clay"
                }`}
              >
                {num(s.items.length, locale)}
              </span>
            </button>
          ))}
        </div>
      )}

      <div key={`${active}-${filter}-${query}-${locale}`}>{body}</div>

      <div className="mt-10 flex flex-col items-start justify-between gap-5 border-t border-clay/20 pt-7 sm:flex-row sm:items-center">
        <DietLegend locale={locale} />
        {!compact && (
          <Link
            href={`/${locale}/menu`}
            className="inline-flex items-center gap-2 text-[0.78rem] font-bold uppercase tracking-[0.14em] text-terracotta transition-colors hover:text-ember"
          >
            {dict.menu.viewComplete}
            <svg viewBox="0 0 24 24" className="h-4 w-4 rtl:-scale-x-100" fill="none" aria-hidden="true">
              <path d="M5 12h13m-5.5-6L19 12l-6.5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}
