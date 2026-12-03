import { image as managedImage } from "@/lib/images";
const px = (id, w, h) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=${w}&h=${h}`;
const IMG = {
  hero: managedImage("images_hero_feast_jpg"),
  hearthChef: managedImage("images_hearth_chef_jpg"),
  diningRoom: px(19503771, 1200, 1500),
  diningRoomWide: px(37307304, 1400, 900),
  tableCandles: px(15945597, 900, 1200),
  intimateTable: px(2817462, 1200, 900),
  pastaHands: px(11209143, 1e3, 1250),
  freshPasta: px(4699961, 1200, 800),
  veggiePizza: px(33592995, 1e3, 1e3),
  grillPlatter: px(33451420, 1e3, 1e3),
  ravioli: px(36999963, 1e3, 1e3),
  dessert: px(29259654, 1e3, 1e3),
  shishitos: px(31460001, 1e3, 1e3),
  ribeyeFlame: px(36683019, 1e3, 1e3),
  gardenBoard: px(37490817, 1e3, 1e3),
  charredBread: px(22940117, 1e3, 1e3),
  squashFlatbread: px(3756986, 1e3, 1e3),
  dessertBerries: px(31815432, 1e3, 1e3)
};
const RESTAURANT = {
  name: "Ember & Oak",
  tagline: "Live-fire kitchen",
  cuisine: "Wood-fired Pacific Northwest",
  city: "Portland, Oregon",
  established: 2016,
  address: {
    line1: "418 NE Alberta Street",
    line2: "Alberta Arts District",
    city: "Portland",
    state: "OR",
    zip: "97211",
    full: "418 NE Alberta St, Portland, OR 97211"
  },
  phone: "(503) 555-0142",
  phoneHref: "tel:+15035550142",
  email: "hello@emberandoakpdx.com",
  mapsHref: "https://www.google.com/maps/search/?api=1&query=418+NE+Alberta+Street+Portland+OR+97211",
  directionsHref: "https://www.google.com/maps/dir/?api=1&destination=418+NE+Alberta+Street+Portland+OR+97211",
  seats: 58,
  priceLevel: "$$$",
  crossStreet: "NE 5th & Alberta",
  parking: "Street parking on Alberta; the NE 5th Ave lot is free after 6pm.",
  transit: "Line 17 bus stops at NE Alberta & 5th, one block from the door.",
  social: [
    { label: "Instagram", href: "https://instagram.com", handle: "@emberandoakpdx" },
    { label: "Facebook", href: "https://facebook.com", handle: "/emberandoak" }
  ],
  intro: "We cook everything over Oregon oak and apple wood, in a hearth we built ourselves. The menu changes with what the farms send, the bread is proofed for two days, and the room is built for staying a while."
};
const HOURS = [
  { day: "Monday", short: "Mon", index: 1, closed: true, segments: [] },
  {
    day: "Tuesday",
    short: "Tue",
    index: 2,
    segments: [{ open: "17:00", close: "22:00" }]
  },
  {
    day: "Wednesday",
    short: "Wed",
    index: 3,
    segments: [{ open: "17:00", close: "22:00" }]
  },
  {
    day: "Thursday",
    short: "Thu",
    index: 4,
    segments: [{ open: "17:00", close: "22:00" }]
  },
  {
    day: "Friday",
    short: "Fri",
    index: 5,
    segments: [{ open: "17:00", close: "23:00" }]
  },
  {
    day: "Saturday",
    short: "Sat",
    index: 6,
    segments: [
      { open: "10:30", close: "14:00", label: "Brunch" },
      { open: "17:00", close: "23:00", label: "Dinner" }
    ]
  },
  {
    day: "Sunday",
    short: "Sun",
    index: 0,
    segments: [
      { open: "10:30", close: "14:00", label: "Brunch" },
      { open: "16:00", close: "21:00", label: "Dinner" }
    ]
  }
];
const OCCASIONS = [
  "No special occasion",
  "Birthday",
  "Anniversary",
  "Date night",
  "Business dinner",
  "Celebration",
  "Hearth counter (chef's table)"
];
const FAQS = [
  {
    q: "Do you take walk-ins?",
    a: "Yes \u2014 we hold eight seats at the hearth counter and a few bar tables every night for walk-ins. On Fridays and Saturdays the wait can run 45 minutes after 7pm."
  },
  {
    q: "How big can a party be?",
    a: "Our dining room seats 58. Parties of seven or more book as a group reservation: we'll confirm a set menu by email within a few hours."
  },
  {
    q: "Can you handle allergies?",
    a: "Tell us in the notes field and the kitchen will flag the ticket. Most of the menu is naturally gluten-free; we cook with nuts, shellfish and dairy on the same hearth."
  },
  {
    q: "Is there a corkage fee?",
    a: "$25 per bottle, waived on Mondays\u2026 which is to say never, because we're closed. Waived on the first Tuesday of each month instead."
  },
  {
    q: "Do you have parking?",
    a: "Street parking on Alberta, plus a free lot on NE 5th Ave after 6pm. The 17 bus stops one block away."
  }
];
export {
  FAQS,
  HOURS,
  IMG,
  OCCASIONS,
  RESTAURANT
};
