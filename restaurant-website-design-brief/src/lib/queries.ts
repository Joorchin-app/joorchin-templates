import { asc, count, desc } from "drizzle-orm";

import { db } from "@/db";
import { menuItems, menuSections, reservations, reviews } from "@/db/schema";
import { SEED_ITEMS, SEED_REVIEWS, SEED_SECTIONS, localizeItem, type MenuBundle } from "@/data/menu";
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
  createdAt: Date;
};

/* ------------------------------------------------------------------ */
/* Seeding                                                             */
/* ------------------------------------------------------------------ */

let seedChecked = false;

/** Idempotently seeds bilingual demo content on first read. */
export async function ensureSeeded(): Promise<void> {
  if (seedChecked) return;
  seedChecked = true;

  try {
    const [existing] = await db.select({ value: count() }).from(menuItems);
    if ((existing?.value ?? 0) > 0) return;

    await db
      .insert(menuSections)
      .values(
        SEED_SECTIONS.map((s) => ({
          slug: s.slug,
          title: s.title,
          titleFa: s.titleFa,
          blurb: s.blurb,
          blurbFa: s.blurbFa,
          sortOrder: s.sortOrder,
        })),
      )
      .onConflictDoNothing({ target: menuSections.slug });

    await db
      .insert(menuItems)
      .values(
        SEED_ITEMS.map((i, index) => ({
          slug: i.slug,
          sectionSlug: i.section,
          name: i.name,
          nameFa: i.nameFa,
          description: i.description,
          descriptionFa: i.descriptionFa,
          priceCents: i.priceCents,
          tags: i.tags ?? [],
          signature: i.signature ?? false,
          available: true,
          sortOrder: index,
        })),
      )
      .onConflictDoNothing({ target: menuItems.slug });

    await db
      .insert(reviews)
      .values(
        SEED_REVIEWS.map((r) => ({
          author: r.author,
          authorFa: r.authorFa,
          meta: r.meta,
          metaFa: r.metaFa,
          rating: r.rating,
          body: r.body,
          bodyFa: r.bodyFa,
          source: r.source,
          sortOrder: r.sortOrder,
        })),
      )
      .onConflictDoNothing({ target: [reviews.author, reviews.source] });
  } catch (error) {
    seedChecked = false;
    console.error("[seed] failed:", error);
  }
}

/* ------------------------------------------------------------------ */
/* Reads                                                               */
/* ------------------------------------------------------------------ */

const fallbackMenu = (locale: Locale): MenuBundle =>
  SEED_SECTIONS.map((section) => ({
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

export async function getMenu(locale: Locale): Promise<{ menu: MenuBundle; live: boolean }> {
  try {
    await ensureSeeded();
    const [sectionRows, itemRows] = await Promise.all([
      db.select().from(menuSections).orderBy(asc(menuSections.sortOrder)),
      db.select().from(menuItems).orderBy(asc(menuItems.sortOrder)),
    ]);

    if (sectionRows.length === 0) return { menu: fallbackMenu(locale), live: false };

    const itemsBySection = new Map<string, MenuBundle[number]["items"]>();
    for (const row of itemRows) {
      const list = itemsBySection.get(row.sectionSlug) ?? [];
      list.push({
        id: row.id,
        slug: row.slug,
        sectionSlug: row.sectionSlug,
        ...localizeItem(row, locale),
        priceCents: row.priceCents,
        tags: row.tags ?? [],
        signature: row.signature,
        available: row.available,
        sortOrder: row.sortOrder,
      });
      itemsBySection.set(row.sectionSlug, list);
    }

    return {
      live: true,
      menu: sectionRows.map((s) => ({
        slug: s.slug,
        title: locale === "fa" ? s.titleFa || s.title : s.title,
        blurb: locale === "fa" ? s.blurbFa || s.blurb : s.blurb,
        sortOrder: s.sortOrder,
        items: itemsBySection.get(s.slug) ?? [],
      })),
    };
  } catch (error) {
    console.error("[menu] falling back to static data:", error);
    return { menu: fallbackMenu(locale), live: false };
  }
}

export async function getReviews(locale: Locale): Promise<Review[]> {
  try {
    await ensureSeeded();
    const rows = await db.select().from(reviews).orderBy(asc(reviews.sortOrder));
    if (rows.length === 0) throw new Error("empty");
    return rows.map((r) => ({
      id: r.id,
      author: locale === "fa" ? r.authorFa || r.author : r.author,
      meta: locale === "fa" ? r.metaFa || r.meta : r.meta,
      rating: r.rating,
      body: locale === "fa" ? r.bodyFa || r.body : r.body,
      source: r.source,
      sortOrder: r.sortOrder,
    }));
  } catch (error) {
    console.error("[reviews] falling back to static data:", error);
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
}

/* ------------------------------------------------------------------ */
/* Writes                                                              */
/* ------------------------------------------------------------------ */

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

const makeCode = () => {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 5; i += 1) out += alphabet[Math.floor(Math.random() * alphabet.length)];
  return `EO-${out}`;
};

export async function createReservation(input: NewReservation): Promise<Reservation> {
  const [row] = await db
    .insert(reservations)
    .values({
      code: makeCode(),
      name: input.name,
      email: input.email,
      phone: input.phone,
      date: input.date,
      time: input.time,
      partySize: input.partySize,
      occasion: input.occasion ?? null,
      notes: input.notes ?? null,
      locale: input.locale,
      status: "confirmed",
    })
    .returning();

  return row;
}

export async function listReservations(limit = 80): Promise<Reservation[]> {
  const rows = await db
    .select()
    .from(reservations)
    .orderBy(asc(reservations.date), asc(reservations.time), desc(reservations.id))
    .limit(limit);
  return rows;
}
