import { asc, count, desc } from "drizzle-orm";

import { db } from "@/db";
import { menuItems, menuSections, reservations, reviews } from "@/db/schema";
import {
  SEED_ITEMS,
  SEED_REVIEWS,
  SEED_SECTIONS,
  type MenuBundle,
  type MenuItem,
} from "@/data/menu";
import { MENU_FA, REVIEWS_FA } from "@/data/menu.fa";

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
  createdAt: Date;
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

/* ------------------------------------------------------------------ */
/* Seeding                                                             */
/* ------------------------------------------------------------------ */

let seedChecked = false;

/** Idempotently seeds both languages the first time the database is read. */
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
          titleFa: MENU_FA[s.slug]?.title ?? s.title,
          blurb: s.blurb,
          blurbFa: MENU_FA[s.slug]?.blurb ?? s.blurb,
          sortOrder: s.sortOrder,
        })),
      )
      .onConflictDoNothing({ target: menuSections.slug });

    await db
      .insert(menuItems)
      .values(
        SEED_ITEMS.map((i) => ({
          slug: i.slug,
          sectionSlug: i.sectionSlug,
          name: i.name,
          nameFa: MENU_FA[i.slug]?.name ?? i.name,
          description: i.description,
          descriptionFa: MENU_FA[i.slug]?.description ?? i.description,
          priceCents: i.priceCents,
          tags: i.tags,
          signature: i.signature,
          available: i.available,
          sortOrder: i.sortOrder,
        })),
      )
      .onConflictDoNothing({ target: menuItems.slug });

    await db
      .insert(reviews)
      .values(
        SEED_REVIEWS.map((r) => ({
          author: r.author,
          meta: r.meta,
          metaFa: REVIEWS_FA[r.author]?.meta ?? r.meta,
          rating: r.rating,
          body: r.body,
          bodyFa: REVIEWS_FA[r.author]?.body ?? r.body,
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

const fallbackMenu = (): MenuBundle =>
  SEED_SECTIONS.map((section) => ({
    ...withFa({ ...section, items: [] as MenuItem[] }),
    items: SEED_ITEMS.filter((i) => i.sectionSlug === section.slug)
      .sort((a, b) => a.sortOrder - b.sortOrder)
      .map((i) => withFa(i)),
  }));

const fallbackReviews = (): Review[] =>
  SEED_REVIEWS.map((r, i) => ({
    id: i + 1,
    ...r,
    metaFa: REVIEWS_FA[r.author]?.meta ?? r.meta,
    bodyFa: REVIEWS_FA[r.author]?.body ?? r.body,
  }));

export async function getMenu(): Promise<{ menu: MenuBundle; live: boolean }> {
  try {
    await ensureSeeded();
    const [sectionRows, itemRows] = await Promise.all([
      db.select().from(menuSections).orderBy(asc(menuSections.sortOrder)),
      db.select().from(menuItems).orderBy(asc(menuItems.sortOrder)),
    ]);

    if (sectionRows.length === 0) return { menu: fallbackMenu(), live: false };

    const itemsBySection = new Map<string, MenuItem[]>();
    for (const row of itemRows) {
      const list = itemsBySection.get(row.sectionSlug) ?? [];
      list.push(
        withFa({
          id: row.id,
          slug: row.slug,
          sectionSlug: row.sectionSlug,
          name: row.name,
          description: row.description,
          nameFa: row.nameFa || MENU_FA[row.slug]?.name,
          descriptionFa: row.descriptionFa || MENU_FA[row.slug]?.description,
          priceCents: row.priceCents,
          tags: row.tags ?? [],
          signature: row.signature,
          available: row.available,
          sortOrder: row.sortOrder,
        }),
      );
      itemsBySection.set(row.sectionSlug, list);
    }

    return {
      live: true,
      menu: sectionRows.map((s) => ({
        slug: s.slug,
        title: s.title,
        blurb: s.blurb,
        titleFa: s.titleFa || MENU_FA[s.slug]?.title,
        blurbFa: s.blurbFa || MENU_FA[s.slug]?.blurb,
        sortOrder: s.sortOrder,
        items: itemsBySection.get(s.slug) ?? [],
      })),
    };
  } catch (error) {
    console.error("[menu] falling back to static data:", error);
    return { menu: fallbackMenu(), live: false };
  }
}

export async function getReviews(): Promise<Review[]> {
  try {
    await ensureSeeded();
    const rows = await db.select().from(reviews).orderBy(asc(reviews.sortOrder));
    if (rows.length === 0) throw new Error("empty");
    return rows.map((r) => ({
      id: r.id,
      author: r.author,
      meta: r.meta,
      metaFa: r.metaFa || REVIEWS_FA[r.author]?.meta || r.meta,
      rating: r.rating,
      body: r.body,
      bodyFa: r.bodyFa || REVIEWS_FA[r.author]?.body || r.body,
      source: r.source,
      sortOrder: r.sortOrder,
    }));
  } catch (error) {
    console.error("[reviews] falling back to static data:", error);
    return fallbackReviews();
  }
}

/* ------------------------------------------------------------------ */
/* Writes                                                              */
/* ------------------------------------------------------------------ */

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
      service: input.service,
      date: input.date,
      time: input.time,
      partySize: input.partySize,
      occasion: input.occasion ?? null,
      notes: input.notes ?? null,
      status: "confirmed",
    })
    .returning();

  return row;
}

export async function listReservations(limit = 40): Promise<Reservation[]> {
  return db
    .select()
    .from(reservations)
    .orderBy(asc(reservations.date), asc(reservations.time), desc(reservations.id))
    .limit(limit);
}

export async function countReservations(): Promise<number> {
  const [row] = await db.select({ value: count() }).from(reservations);
  return row?.value ?? 0;
}
