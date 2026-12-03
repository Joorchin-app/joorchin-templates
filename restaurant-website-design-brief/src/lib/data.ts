// Client-side data layer. The Next.js build read from Postgres with a seed
// catalogue as fallback; in the Vite port the seed catalogue IS the data source.
// No database, no Drizzle — pure in-memory reads over the seed data.

import {
  SEED_ITEMS,
  SEED_REVIEWS,
  SEED_SECTIONS,
  localizeItem,
  type MenuBundle,
} from "@/data/menu";
import type { Locale } from "@/i18n/config";

export type Review = {
  id: number;
  author: string;
  meta: string;
  rating: number;
  body: string;
  source: string;
  sortOrder: number;
};

export type Reservation = {
  id: number;
  code: string;
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  occasion: string | null;
  notes: string | null;
  locale: string;
  status: string;
  createdAt: string;
};

export type NewReservation = {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  partySize: number;
  occasion?: string | null;
  notes?: string | null;
  locale: Locale;
};

/** Build the menu bundle for a locale from the seed catalogue. */
export function getMenu(locale: Locale): MenuBundle {
  return SEED_SECTIONS.map((section) => ({
    slug: section.slug,
    title: locale === "fa" ? section.titleFa : section.title,
    blurb: locale === "fa" ? section.blurbFa : section.blurb,
    sortOrder: section.sortOrder,
    items: SEED_ITEMS.filter((i) => i.section === section.slug).map((i, index) => ({
      id: index + 1,
      slug: i.slug,
      sectionSlug: i.section,
      ...localizeItem(i, locale),
      priceCents: i.priceCents,
      tags: i.tags ?? [],
      signature: i.signature ?? false,
      available: true,
      sortOrder: index,
    })),
  }));
}

/** Build the reviews list for a locale from the seed catalogue. */
export function getReviews(locale: Locale): Review[] {
  return SEED_REVIEWS.map((r, i) => ({
    id: i + 1,
    author: locale === "fa" ? r.authorFa || r.author : r.author,
    meta: locale === "fa" ? r.metaFa || r.meta : r.meta,
    rating: r.rating,
    body: locale === "fa" ? r.bodyFa || r.body : r.body,
    source: r.source,
    sortOrder: r.sortOrder,
  }));
}
