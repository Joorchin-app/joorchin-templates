// Client-side data layer. The Next.js build read from Postgres with a seed
// catalogue as fallback; in the Vite port the seed catalogue IS the data source.
// No database, no Drizzle — pure in-memory reads over the seed data, with the
// Persian copy merged in from menu.fa.ts.

import {
  SEED_ITEMS,
  SEED_REVIEWS,
  SEED_SECTIONS,
  type MenuBundle,
  type MenuItem,
} from "@/data/menu";
import { MENU_FA, REVIEWS_FA } from "@/data/menu.fa";
import type { Locale } from "@/i18n/config";

export type Review = {
  id: number;
  author: string;
  meta: string;
  metaFa: string;
  rating: number;
  body: string;
  bodyFa: string;
  source: string;
  sortOrder: number;
};

export type Reservation = {
  id: number;
  code: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  partySize: number;
  occasion: string | null;
  notes: string | null;
  status: string;
  createdAt: string;
};

export type NewReservation = {
  name: string;
  email: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  partySize: number;
  occasion?: string | null;
  notes?: string | null;
  locale: Locale;
};

const withFa = <T extends { slug: string }>(row: T): T => {
  const fa = MENU_FA[row.slug];
  return {
    ...row,
    ...(fa?.name ? { nameFa: fa.name } : {}),
    ...(fa?.description ? { descriptionFa: fa.description } : {}),
    ...(fa?.title ? { titleFa: fa.title } : {}),
    ...(fa?.blurb ? { blurbFa: fa.blurb } : {}),
  };
};

/** Build the menu bundle from the seed catalogue (both languages merged). */
export function getMenu(_locale?: Locale): MenuBundle {
  return SEED_SECTIONS.map((section) => ({
    ...withFa({ ...section, items: [] as MenuItem[] }),
    items: SEED_ITEMS.filter((i) => i.sectionSlug === section.slug)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((i) => withFa(i)),
  }));
}

/** Build the reviews list from the seed catalogue. */
export function getReviews(): Review[] {
  return SEED_REVIEWS.map((r, i) => ({
    id: i + 1,
    ...r,
    metaFa: REVIEWS_FA[r.author]?.meta ?? r.meta,
    bodyFa: REVIEWS_FA[r.author]?.body ?? r.body,
  }));
}
