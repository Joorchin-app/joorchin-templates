import { image } from "@/site/lib/images";
const IMG = {
  hero: image("hero", { width: 1600, height: 1e3 }),
  hearthChef: image("hearthChef", { width: 1e3, height: 1250 }),
  diningRoom: image("diningRoom", { width: 1200, height: 1500 }),
  diningRoomWide: image("diningRoomWide", { width: 1400, height: 900 }),
  tableCandles: image("tableCandles", { width: 900, height: 1200 }),
  intimateTable: image("intimateTable", { width: 1200, height: 900 }),
  pastaHands: image("pastaHands", { width: 1e3, height: 1250 }),
  freshPasta: image("freshPasta", { width: 1200, height: 800 }),
  veggiePizza: image("veggiePizza", { width: 1600, height: 700 }),
  grillPlatter: image("grillPlatter", { width: 400, height: 400 }),
  dessert: image("dessert", { width: 900, height: 900 }),
  shishitos: image("shishitos", { width: 900, height: 900 }),
  ribeyeFlame: image("ribeyeFlame", { width: 900, height: 900 }),
  gardenBoard: image("gardenBoard", { width: 900, height: 900 }),
  charredBread: image("charredBread", { width: 1e3, height: 1e3 }),
  dessertBerries: image("dessertBerries", { width: 900, height: 900 })
};
const RESTAURANT = {
  name: "Ember & Oak",
  nameFa: "\u0627\u0645\u0628\u0631 \u0627\u0646\u062F \u0627\u0648\u06A9",
  phone: "(503) 555-0142",
  phoneHref: "tel:+15035550142",
  email: "hello@emberandoakpdx.com",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=418+NE+Alberta+Street+Portland+OR+97211",
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=418+NE+Alberta+Street+Portland+OR+97211",
  established: 2016,
  seats: 58,
  priceLevel: "$$$",
  address: {
    line1: "418 NE Alberta Street",
    line2: "Alberta Arts District",
    line2Fa: "\u0645\u062D\u0644\u0647\u0654 \u0647\u0646\u0631\u06CC \u0622\u0644\u0628\u0631\u062A\u0627",
    city: "Portland",
    state: "OR",
    zip: "97211",
    country: "United States",
    full: "418 NE Alberta St, Portland, OR 97211"
  },
  crossStreet: "NE 5th & Alberta",
  parking: "Street parking on Alberta; the NE 5th Ave lot is free after 6pm.",
  parkingFa: "\u067E\u0627\u0631\u06A9\u06CC\u0646\u06AF \u062E\u06CC\u0627\u0628\u0627\u0646\u06CC \u062F\u0631 \u0622\u0644\u0628\u0631\u062A\u0627\u061B \u067E\u0627\u0631\u06A9\u06CC\u0646\u06AF \u062E\u06CC\u0627\u0628\u0627\u0646 \u067E\u0646\u062C\u0645 \u0634\u0645\u0627\u0644\u200C\u0634\u0631\u0642\u06CC \u0628\u0639\u062F \u0627\u0632 \u0633\u0627\u0639\u062A \u06F6 \u0639\u0635\u0631 \u0631\u0627\u06CC\u06AF\u0627\u0646 \u0627\u0633\u062A.",
  transit: "Line 17 bus stops at NE Alberta & 5th, one block from the door.",
  transitFa: "\u0627\u062A\u0648\u0628\u0648\u0633 \u062E\u0637 \u06F1\u06F7 \u062F\u0631 \u062A\u0642\u0627\u0637\u0639 \u0622\u0644\u0628\u0631\u062A\u0627 \u0648 \u067E\u0646\u062C\u0645 \u062A\u0648\u0642\u0641 \u0645\u06CC\u200C\u06A9\u0646\u062F\u060C \u06CC\u06A9 \u0628\u0644\u0648\u06A9 \u062A\u0627 \u062F\u0631 \u0648\u0631\u0648\u062F\u06CC.",
  social: [
    { label: "Instagram", href: "https://instagram.com", handle: "@emberandoakpdx" },
    { label: "Facebook", href: "https://facebook.com", handle: "/emberandoak" }
  ]
};
const HOURS = [
  { index: 1, closed: true, segments: [] },
  { index: 2, segments: [{ open: "17:00", close: "22:00" }] },
  { index: 3, segments: [{ open: "17:00", close: "22:00" }] },
  { index: 4, segments: [{ open: "17:00", close: "22:00" }] },
  { index: 5, segments: [{ open: "17:00", close: "23:00" }] },
  {
    index: 6,
    segments: [
      { open: "10:30", close: "14:00", kind: "brunch" },
      { open: "17:00", close: "23:00", kind: "dinner" }
    ]
  },
  {
    index: 0,
    segments: [
      { open: "10:30", close: "14:00", kind: "brunch" },
      { open: "16:00", close: "21:00", kind: "dinner" }
    ]
  }
];
const HOURS_DISPLAY = [1, 2, 3, 4, 5, 6, 0];
const hoursForDayIndex = (index) => HOURS.find((h) => h.index === index);
const OCCASION_INDEX = {
  none: 0
};
export {
  HOURS,
  HOURS_DISPLAY,
  IMG,
  OCCASION_INDEX,
  RESTAURANT,
  hoursForDayIndex
};
