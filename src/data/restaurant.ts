import { image, type ImageKey } from "@/lib/images";

/** Every photo resolves through the declared manifest — never a raw URL. */
export const IMG: Record<ImageKey, string> = {
  hero: image("hero", { width: 1600, height: 1000 }),
  hearthChef: image("hearthChef", { width: 1000, height: 1250 }),
  diningRoom: image("diningRoom", { width: 1200, height: 1500 }),
  diningRoomWide: image("diningRoomWide", { width: 1400, height: 900 }),
  tableCandles: image("tableCandles", { width: 900, height: 1200 }),
  intimateTable: image("intimateTable", { width: 1200, height: 900 }),
  pastaHands: image("pastaHands", { width: 1000, height: 1250 }),
  freshPasta: image("freshPasta", { width: 1200, height: 800 }),
  veggiePizza: image("veggiePizza", { width: 1600, height: 700 }),
  grillPlatter: image("grillPlatter", { width: 400, height: 400 }),
  dessert: image("dessert", { width: 900, height: 900 }),
  shishitos: image("shishitos", { width: 900, height: 900 }),
  ribeyeFlame: image("ribeyeFlame", { width: 900, height: 900 }),
  gardenBoard: image("gardenBoard", { width: 900, height: 900 }),
  charredBread: image("charredBread", { width: 1000, height: 1000 }),
  dessertBerries: image("dessertBerries", { width: 900, height: 900 }),
};

/** Locale-invariant facts. Copy lives in `src/locales/*.json` and the database. */
export const RESTAURANT = {
  name: "Ember & Oak",
  nameFa: "امبر اند اوک",
  phone: "(503) 555-0142",
  phoneHref: "tel:+15035550142",
  email: "hello@emberandoakpdx.com",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=418+NE+Alberta+Street+Portland+OR+97211",
  directionsHref:
    "https://www.google.com/maps/dir/?api=1&destination=418+NE+Alberta+Street+Portland+OR+97211",
  established: 2016,
  seats: 58,
  priceLevel: "$$$",
  address: {
    line1: "418 NE Alberta Street",
    line2: "Alberta Arts District",
    line2Fa: "محلهٔ هنری آلبرتا",
    city: "Portland",
    state: "OR",
    zip: "97211",
    country: "United States",
    full: "418 NE Alberta St, Portland, OR 97211",
  },
  crossStreet: "NE 5th & Alberta",
  parking:
    "Street parking on Alberta; the NE 5th Ave lot is free after 6pm.",
  parkingFa:
    "پارکینگ خیابانی در آلبرتا؛ پارکینگ خیابان پنجم شمال‌شرقی بعد از ساعت ۶ عصر رایگان است.",
  transit: "Line 17 bus stops at NE Alberta & 5th, one block from the door.",
  transitFa: "اتوبوس خط ۱۷ در تقاطع آلبرتا و پنجم توقف می‌کند، یک بلوک تا در ورودی.",
  social: [
    { label: "Instagram", href: "https://instagram.com", handle: "@emberandoakpdx" },
    { label: "Facebook", href: "https://facebook.com", handle: "/emberandoak" },
  ],
};

export type DayHours = {
  /** 0 = Sunday … 6 = Saturday */
  index: number;
  closed?: boolean;
  segments: Array<{ open: string; close: string; kind?: "brunch" | "dinner" }>;
};

/** Day names come from `days.long` / `days.short` in the locale catalogues. */
export const HOURS: DayHours[] = [
  { index: 1, closed: true, segments: [] },
  { index: 2, segments: [{ open: "17:00", close: "22:00" }] },
  { index: 3, segments: [{ open: "17:00", close: "22:00" }] },
  { index: 4, segments: [{ open: "17:00", close: "22:00" }] },
  { index: 5, segments: [{ open: "17:00", close: "23:00" }] },
  {
    index: 6,
    segments: [
      { open: "10:30", close: "14:00", kind: "brunch" },
      { open: "17:00", close: "23:00", kind: "dinner" },
    ],
  },
  {
    index: 0,
    segments: [
      { open: "10:30", close: "14:00", kind: "brunch" },
      { open: "16:00", close: "21:00", kind: "dinner" },
    ],
  },
];

/** Monday-first display order for the hours table. */
export const HOURS_DISPLAY = [1, 2, 3, 4, 5, 6, 0];

export const hoursForDayIndex = (index: number) => HOURS.find((h) => h.index === index);

export const OCCASION_INDEX = {
  none: 0,
};
