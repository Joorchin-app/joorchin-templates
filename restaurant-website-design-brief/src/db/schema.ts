import {
  boolean,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

/** Menu sections — English + Persian copy, per the J-T model contract. */
export const menuSections = pgTable(
  "menu_sections",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    title: text("title").notNull(),
    titleFa: text("title_fa").notNull().default(""),
    blurb: text("blurb").notNull().default(""),
    blurbFa: text("blurb_fa").notNull().default(""),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [uniqueIndex("menu_sections_slug_idx").on(t.slug)],
);

export const menuItems = pgTable(
  "menu_items",
  {
    id: serial("id").primaryKey(),
    slug: text("slug").notNull().unique(),
    sectionSlug: text("section_slug")
      .notNull()
      .references(() => menuSections.slug, { onDelete: "cascade" }),
    name: text("name").notNull(),
    nameFa: text("name_fa").notNull().default(""),
    description: text("description").notNull().default(""),
    descriptionFa: text("description_fa").notNull().default(""),
    priceCents: integer("price_cents").notNull().default(0),
    tags: text("tags").array().notNull().default([]),
    signature: boolean("signature").notNull().default(false),
    available: boolean("available").notNull().default(true),
    sortOrder: integer("sort_order").notNull().default(0),
  },
  (t) => [uniqueIndex("menu_items_slug_idx").on(t.slug), index("menu_items_section_idx").on(t.sectionSlug)],
);

export const reviews = pgTable(
  "reviews",
  {
    id: serial("id").primaryKey(),
    author: text("author").notNull(),
    authorFa: text("author_fa").notNull().default(""),
    meta: text("meta").notNull().default(""),
    metaFa: text("meta_fa").notNull().default(""),
    rating: integer("rating").notNull().default(5),
    body: text("body").notNull(),
    bodyFa: text("body_fa").notNull().default(""),
    source: text("source").notNull().default("Google"),
    sortOrder: integer("sort_order").notNull().default(0),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("reviews_author_source_idx").on(t.author, t.source)],
);

export const reservations = pgTable(
  "reservations",
  {
    id: serial("id").primaryKey(),
    code: text("code").notNull().unique(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    phone: text("phone").notNull(),
    date: text("date").notNull(),
    time: text("time").notNull(),
    partySize: integer("party_size").notNull(),
    occasion: text("occasion"),
    notes: text("notes"),
    locale: text("locale").notNull().default("en"),
    status: text("status").notNull().default("confirmed"),
    createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [uniqueIndex("reservations_code_idx").on(t.code)],
);

export type MenuSectionRow = typeof menuSections.$inferSelect;
export type MenuItemRow = typeof menuItems.$inferSelect;
export type ReviewRow = typeof reviews.$inferSelect;
export type ReservationRow = typeof reservations.$inferSelect;
