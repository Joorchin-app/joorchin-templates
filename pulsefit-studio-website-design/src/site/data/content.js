import { image as managedImage } from "@/lib/images";
const heroImg = managedImage("hero_jpg");
const hiitImg = managedImage("class_hiit_jpg");
const yogaImg = managedImage("class_yoga_jpg");
const strengthImg = managedImage("class_strength_jpg");
const mayaImg = managedImage("coach_maya_jpg");
const darnellImg = managedImage("coach_darnell_jpg");
const lenaImg = managedImage("coach_lena_jpg");
const marcusImg = managedImage("story_marcus_jpg");
const priyaImg = managedImage("story_priya_jpg");
const elenaImg = managedImage("story_elena_jpg");
const IMAGES = { hero: heroImg };
const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const DAY_LONG = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday"
};
const TIME_SLOTS = [
  { id: "early", label: "Early morning", hint: "6:00 \u2013 9:00 AM", minutes: 6 * 60 },
  { id: "lunch", label: "Lunch break", hint: "12:15 \u2013 1:00 PM", minutes: 12 * 60 + 15 },
  { id: "evening", label: "Evening", hint: "5:30 \u2013 7:30 PM", minutes: 17 * 60 + 30 }
];
const CLASSES = [
  {
    id: "hiit",
    name: "HIIT Inferno",
    short: "HIIT",
    tagline: "Intervals that hit every system",
    level: 4,
    duration: 45,
    kcal: 650,
    coachId: "maya",
    description: "Sleds, ropes, air bikes and a clock that never lies. Forty-five minutes of work-to-rest intervals scaled to your heart-rate zone. You'll hate minute thirty. You'll crave it tomorrow.",
    tags: ["Conditioning", "Fat burn", "Team energy"],
    image: hiitImg,
    dot: "bg-neon",
    accent: "text-neon",
    popular: true
  },
  {
    id: "yoga",
    name: "Vinyasa Flow",
    short: "Yoga",
    tagline: "Breath-led strength you can feel",
    level: 2,
    duration: 50,
    kcal: 350,
    coachId: "lena",
    description: "A heated, breath-led flow that builds heat, mobility and a quiet mind. Expect arm balances, long holds and deep hip work. This isn't a nap \u2014 it's the hardest easy thing you'll do all week.",
    tags: ["Mobility", "Recovery", "Focus"],
    image: yogaImg,
    dot: "bg-lime",
    accent: "text-lime"
  },
  {
    id: "strength",
    name: "Iron Works",
    short: "Strength",
    tagline: "Heavy is a skill. We practise it.",
    level: 3,
    duration: 55,
    kcal: 450,
    coachId: "darnell",
    description: "Barbell fundamentals through to heavy singles. Squat, hinge, press and pull, programmed in six-week blocks with real progression. Twelve lifters max, so every rep gets eyes on it.",
    tags: ["Hypertrophy", "Power", "Technique"],
    image: strengthImg,
    dot: "bg-bone",
    accent: "text-bone"
  }
];
const CLASS_MAP = Object.fromEntries(CLASSES.map((c) => [c.id, c]));
const COACHES = [
  {
    id: "maya",
    name: "Maya Reyes",
    first: "Maya",
    role: "Head Coach \xB7 HIIT",
    years: 9,
    certs: ["NASM-CPT", "PN L1", "CPR-AED"],
    quote: "If I can't hear you breathing, you're not working. If I can hear you laughing, you're doing it right.",
    favMove: "Heavy sled push",
    image: mayaImg,
    dot: "bg-neon"
  },
  {
    id: "darnell",
    name: "Darnell Price",
    first: "Darnell",
    role: "Strength Lead \xB7 Barbell",
    years: 12,
    certs: ["CSCS", "USAW L2", "FMS Level 2"],
    quote: "Heavy is a skill. We don't chase numbers \u2014 we build them, one clean rep at a time.",
    favMove: "Trap-bar deadlift",
    image: darnellImg,
    dot: "bg-bone"
  },
  {
    id: "lena",
    name: "Lena Okafor",
    first: "Lena",
    role: "Yoga & Mobility Director",
    years: 7,
    certs: ["RYT-500", "FRC Mobility", "Breathwork"],
    quote: "Breath first. Everything else \u2014 the balance, the strength, the quiet \u2014 follows.",
    favMove: "Crow to handstand",
    image: lenaImg,
    dot: "bg-lime"
  }
];
const COACH_MAP = Object.fromEntries(COACHES.map((c) => [c.id, c]));
const S = (id, day, time, classId, coachId, capacity, booked) => ({
  id,
  day,
  time,
  classId,
  coachId,
  capacity,
  booked
});
const SESSIONS = [
  S("mon-hiit-0600", "Mon", 6 * 60, "hiit", "maya", 16, 13),
  S("mon-yoga-1215", "Mon", 12 * 60 + 15, "yoga", "lena", 16, 6),
  S("mon-str-1730", "Mon", 17 * 60 + 30, "strength", "darnell", 12, 11),
  S("mon-hiit-1900", "Mon", 19 * 60, "hiit", "maya", 16, 9),
  S("tue-str-0630", "Tue", 6 * 60 + 30, "strength", "darnell", 12, 7),
  S("tue-yoga-0900", "Tue", 9 * 60, "yoga", "lena", 16, 4),
  S("tue-hiit-1800", "Tue", 18 * 60, "hiit", "maya", 16, 15),
  S("tue-yoga-1915", "Tue", 19 * 60 + 15, "yoga", "lena", 16, 11),
  S("wed-hiit-0600", "Wed", 6 * 60, "hiit", "maya", 16, 10),
  S("wed-str-1215", "Wed", 12 * 60 + 15, "strength", "darnell", 12, 5),
  S("wed-hiit-1730", "Wed", 17 * 60 + 30, "hiit", "maya", 16, 14),
  S("wed-yoga-1900", "Wed", 19 * 60, "yoga", "lena", 16, 8),
  S("thu-str-0630", "Thu", 6 * 60 + 30, "strength", "darnell", 12, 9),
  S("thu-hiit-0900", "Thu", 9 * 60, "hiit", "maya", 16, 12),
  S("thu-str-1800", "Thu", 18 * 60, "strength", "darnell", 12, 11),
  S("thu-yoga-1915", "Thu", 19 * 60 + 15, "yoga", "lena", 16, 7),
  S("fri-hiit-0600", "Fri", 6 * 60, "hiit", "maya", 16, 15),
  S("fri-yoga-1215", "Fri", 12 * 60 + 15, "yoga", "lena", 16, 3),
  S("fri-str-1730", "Fri", 17 * 60 + 30, "strength", "darnell", 12, 6),
  S("sat-hiit-0800", "Sat", 8 * 60, "hiit", "maya", 16, 16),
  S("sat-str-0930", "Sat", 9 * 60 + 30, "strength", "darnell", 12, 8),
  S("sat-yoga-1100", "Sat", 11 * 60, "yoga", "lena", 16, 13),
  S("sun-yoga-1000", "Sun", 10 * 60, "yoga", "lena", 16, 9),
  S("sun-hiit-1130", "Sun", 11 * 60 + 30, "hiit", "maya", 16, 5)
];
const PLANS = [
  {
    id: "dropin",
    name: "Drop-in",
    price: 22,
    period: "/ class",
    blurb: "Try it. No strings attached.",
    features: [
      "Any single HIIT, yoga or strength class",
      "Towel, locker and shower access",
      "Book up to 7 days ahead",
      "Free cancellation up to 12h before"
    ],
    cta: "Book a class"
  },
  {
    id: "monthly",
    name: "Monthly",
    price: 129,
    period: "/ month",
    blurb: "For the twice-a-week regular.",
    perClass: "\u2248 $16 a class at 8 visits",
    badge: "Most popular",
    features: [
      "8 classes a month, 2 roll over",
      "All three disciplines",
      "Free 30-minute movement assessment",
      "Priority booking, 10 days ahead",
      "Pause or cancel anytime"
    ],
    cta: "Start monthly"
  },
  {
    id: "unlimited",
    name: "Unlimited",
    price: 189,
    period: "/ month",
    blurb: "Live here. We don't mind.",
    perClass: "\u2248 $13 a class at 14 visits",
    badge: "Best value",
    highlight: true,
    features: [
      "Unlimited classes, all disciplines",
      "Open gym, 5 AM \u2013 10 PM",
      "One guest pass every month",
      "Priority booking, 14 days ahead",
      "Recovery lounge: sauna and cold plunge",
      "Freeze up to 2 months a year"
    ],
    cta: "Go unlimited"
  }
];
const PLAN_MAP = Object.fromEntries(PLANS.map((p) => [p.id, p]));
const STORIES = [
  {
    id: "marcus",
    name: "Marcus T.",
    age: 41,
    program: "Iron Works \xB7 Strength track",
    months: 12,
    quote: "Darnell rebuilt my squat from the ground up. My back surgeon asked what I'd changed. I told him: a coach who actually watches.",
    stats: [
      { value: "170 kg", label: "Deadlift, up from 60" },
      { value: "\u221213%", label: "Body fat" },
      { value: "0", label: "Back-pain flare-ups" }
    ],
    image: marcusImg
  },
  {
    id: "priya",
    name: "Priya S.",
    age: 34,
    program: "HIIT Inferno + Iron Works",
    months: 8,
    quote: "I came for the fitness. I stayed because, for the first time, a gym felt like a team. Maya learned my name on day one and never forgot it.",
    stats: [
      { value: "\u221219 kg", label: "Body weight" },
      { value: "58", label: "Resting HR, down from 78" },
      { value: "1st", label: "Unassisted pull-up" }
    ],
    image: priyaImg
  },
  {
    id: "elena",
    name: "Elena R.",
    age: 29,
    program: "Vinyasa Flow + HIIT",
    months: 6,
    quote: "Lena taught me that recovery isn't the opposite of training \u2014 it is training. I run faster, sleep deeper and finally touch my toes.",
    stats: [
      { value: "\u221222 min", label: "Marathon PR" },
      { value: "7h 30", label: "Sleep, up from 5h" },
      { value: "4\xD7", label: "Sessions a week, kept" }
    ],
    image: elenaImg
  }
];
const MARQUEE_NEON = [
  "No shortcuts",
  "45-minute sessions",
  "Small groups, max 16",
  "First class free",
  "HIIT \xB7 Yoga \xB7 Strength",
  "Brooklyn, NY"
];
const MARQUEE_LIME = [
  "Claim your free class",
  "No card required",
  "No sales pitch",
  "Just show up"
];
const STUDIO = {
  name: "PulseFit Studio",
  street: "214 Iron Street",
  city: "Brooklyn, NY 11211",
  phone: "(718) 555-0142",
  phoneHref: "tel:+17185550142",
  email: "hello@pulsefit.studio",
  hours: [
    { days: "Mon \u2013 Fri", time: "5:30 AM \u2013 9:30 PM" },
    { days: "Sat \u2013 Sun", time: "7:30 AM \u2013 7:00 PM" }
  ]
};
export {
  CLASSES,
  CLASS_MAP,
  COACHES,
  COACH_MAP,
  DAYS,
  DAY_LONG,
  IMAGES,
  MARQUEE_LIME,
  MARQUEE_NEON,
  PLANS,
  PLAN_MAP,
  SESSIONS,
  STORIES,
  STUDIO,
  TIME_SLOTS
};
