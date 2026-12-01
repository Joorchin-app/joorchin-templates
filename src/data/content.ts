import heroImg from "@/assets/img/hero.jpg";
import hiitImg from "@/assets/img/class-hiit.jpg";
import yogaImg from "@/assets/img/class-yoga.jpg";
import strengthImg from "@/assets/img/class-strength.jpg";
import mayaImg from "@/assets/img/coach-maya.jpg";
import darnellImg from "@/assets/img/coach-darnell.jpg";
import lenaImg from "@/assets/img/coach-lena.jpg";
import marcusImg from "@/assets/img/story-marcus.jpg";
import priyaImg from "@/assets/img/story-priya.jpg";
import elenaImg from "@/assets/img/story-elena.jpg";

export const IMAGES = { hero: heroImg };

/* ---------- Types ---------- */
export type ClassId = "hiit" | "yoga" | "strength";
export type CoachId = "maya" | "darnell" | "lena";
export type Day = "Mon" | "Tue" | "Wed" | "Thu" | "Fri" | "Sat" | "Sun";
export type TimeSlot = "early" | "lunch" | "evening";

export const DAYS: Day[] = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const DAY_LONG: Record<Day, string> = {
  Mon: "Monday",
  Tue: "Tuesday",
  Wed: "Wednesday",
  Thu: "Thursday",
  Fri: "Friday",
  Sat: "Saturday",
  Sun: "Sunday",
};

export const TIME_SLOTS: { id: TimeSlot; label: string; hint: string; minutes: number }[] = [
  { id: "early", label: "Early morning", hint: "6:00 – 9:00 AM", minutes: 6 * 60 },
  { id: "lunch", label: "Lunch break", hint: "12:15 – 1:00 PM", minutes: 12 * 60 + 15 },
  { id: "evening", label: "Evening", hint: "5:30 – 7:30 PM", minutes: 17 * 60 + 30 },
];

/* ---------- Class types ---------- */
export interface ClassType {
  id: ClassId;
  name: string;
  short: string;
  tagline: string;
  level: number;
  duration: number;
  kcal: number;
  coachId: CoachId;
  description: string;
  tags: string[];
  image: string;
  /** Tailwind background class used as the class colour dot */
  dot: string;
  /** Tailwind text class used for the class accent */
  accent: string;
  popular?: boolean;
}

export const CLASSES: ClassType[] = [
  {
    id: "hiit",
    name: "HIIT Inferno",
    short: "HIIT",
    tagline: "Intervals that hit every system",
    level: 4,
    duration: 45,
    kcal: 650,
    coachId: "maya",
    description:
      "Sleds, ropes, air bikes and a clock that never lies. Forty-five minutes of work-to-rest intervals scaled to your heart-rate zone. You'll hate minute thirty. You'll crave it tomorrow.",
    tags: ["Conditioning", "Fat burn", "Team energy"],
    image: hiitImg,
    dot: "bg-neon",
    accent: "text-neon",
    popular: true,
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
    description:
      "A heated, breath-led flow that builds heat, mobility and a quiet mind. Expect arm balances, long holds and deep hip work. This isn't a nap — it's the hardest easy thing you'll do all week.",
    tags: ["Mobility", "Recovery", "Focus"],
    image: yogaImg,
    dot: "bg-lime",
    accent: "text-lime",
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
    description:
      "Barbell fundamentals through to heavy singles. Squat, hinge, press and pull, programmed in six-week blocks with real progression. Twelve lifters max, so every rep gets eyes on it.",
    tags: ["Hypertrophy", "Power", "Technique"],
    image: strengthImg,
    dot: "bg-bone",
    accent: "text-bone",
  },
];

export const CLASS_MAP = Object.fromEntries(CLASSES.map((c) => [c.id, c])) as Record<ClassId, ClassType>;

/* ---------- Coaches ---------- */
export interface Coach {
  id: CoachId;
  name: string;
  first: string;
  role: string;
  years: number;
  certs: string[];
  quote: string;
  favMove: string;
  image: string;
  dot: string;
}

export const COACHES: Coach[] = [
  {
    id: "maya",
    name: "Maya Reyes",
    first: "Maya",
    role: "Head Coach · HIIT",
    years: 9,
    certs: ["NASM-CPT", "PN L1", "CPR-AED"],
    quote: "If I can't hear you breathing, you're not working. If I can hear you laughing, you're doing it right.",
    favMove: "Heavy sled push",
    image: mayaImg,
    dot: "bg-neon",
  },
  {
    id: "darnell",
    name: "Darnell Price",
    first: "Darnell",
    role: "Strength Lead · Barbell",
    years: 12,
    certs: ["CSCS", "USAW L2", "FMS Level 2"],
    quote: "Heavy is a skill. We don't chase numbers — we build them, one clean rep at a time.",
    favMove: "Trap-bar deadlift",
    image: darnellImg,
    dot: "bg-bone",
  },
  {
    id: "lena",
    name: "Lena Okafor",
    first: "Lena",
    role: "Yoga & Mobility Director",
    years: 7,
    certs: ["RYT-500", "FRC Mobility", "Breathwork"],
    quote: "Breath first. Everything else — the balance, the strength, the quiet — follows.",
    favMove: "Crow to handstand",
    image: lenaImg,
    dot: "bg-lime",
  },
];

export const COACH_MAP = Object.fromEntries(COACHES.map((c) => [c.id, c])) as Record<CoachId, Coach>;

/* ---------- Weekly schedule ---------- */
export interface Session {
  id: string;
  day: Day;
  /** Minutes from midnight */
  time: number;
  classId: ClassId;
  coachId: CoachId;
  capacity: number;
  booked: number;
}

const S = (id: string, day: Day, time: number, classId: ClassId, coachId: CoachId, capacity: number, booked: number): Session => ({
  id,
  day,
  time,
  classId,
  coachId,
  capacity,
  booked,
});

export const SESSIONS: Session[] = [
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
  S("sun-hiit-1130", "Sun", 11 * 60 + 30, "hiit", "maya", 16, 5),
];

/* ---------- Membership ---------- */
export interface Plan {
  id: string;
  name: string;
  price: number;
  period: string;
  blurb: string;
  perClass?: string;
  features: string[];
  cta: string;
  badge?: string;
  highlight?: boolean;
}

export const PLANS: Plan[] = [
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
      "Free cancellation up to 12h before",
    ],
    cta: "Book a class",
  },
  {
    id: "monthly",
    name: "Monthly",
    price: 129,
    period: "/ month",
    blurb: "For the twice-a-week regular.",
    perClass: "≈ $16 a class at 8 visits",
    badge: "Most popular",
    features: [
      "8 classes a month, 2 roll over",
      "All three disciplines",
      "Free 30-minute movement assessment",
      "Priority booking, 10 days ahead",
      "Pause or cancel anytime",
    ],
    cta: "Start monthly",
  },
  {
    id: "unlimited",
    name: "Unlimited",
    price: 189,
    period: "/ month",
    blurb: "Live here. We don't mind.",
    perClass: "≈ $13 a class at 14 visits",
    badge: "Best value",
    highlight: true,
    features: [
      "Unlimited classes, all disciplines",
      "Open gym, 5 AM – 10 PM",
      "One guest pass every month",
      "Priority booking, 14 days ahead",
      "Recovery lounge: sauna and cold plunge",
      "Freeze up to 2 months a year",
    ],
    cta: "Go unlimited",
  },
];

export const PLAN_MAP = Object.fromEntries(PLANS.map((p) => [p.id, p])) as Record<string, Plan>;

/* ---------- Transformations ---------- */
export interface Story {
  id: string;
  name: string;
  age: number;
  program: string;
  months: number;
  quote: string;
  stats: { value: string; label: string }[];
  image: string;
}

export const STORIES: Story[] = [
  {
    id: "marcus",
    name: "Marcus T.",
    age: 41,
    program: "Iron Works · Strength track",
    months: 12,
    quote:
      "Darnell rebuilt my squat from the ground up. My back surgeon asked what I'd changed. I told him: a coach who actually watches.",
    stats: [
      { value: "170 kg", label: "Deadlift, up from 60" },
      { value: "−13%", label: "Body fat" },
      { value: "0", label: "Back-pain flare-ups" },
    ],
    image: marcusImg,
  },
  {
    id: "priya",
    name: "Priya S.",
    age: 34,
    program: "HIIT Inferno + Iron Works",
    months: 8,
    quote:
      "I came for the fitness. I stayed because, for the first time, a gym felt like a team. Maya learned my name on day one and never forgot it.",
    stats: [
      { value: "−19 kg", label: "Body weight" },
      { value: "58", label: "Resting HR, down from 78" },
      { value: "1st", label: "Unassisted pull-up" },
    ],
    image: priyaImg,
  },
  {
    id: "elena",
    name: "Elena R.",
    age: 29,
    program: "Vinyasa Flow + HIIT",
    months: 6,
    quote:
      "Lena taught me that recovery isn't the opposite of training — it is training. I run faster, sleep deeper and finally touch my toes.",
    stats: [
      { value: "−22 min", label: "Marathon PR" },
      { value: "7h 30", label: "Sleep, up from 5h" },
      { value: "4×", label: "Sessions a week, kept" },
    ],
    image: elenaImg,
  },
];

/* ---------- Misc copy ---------- */
export const MARQUEE_NEON = [
  "No shortcuts",
  "45-minute sessions",
  "Small groups, max 16",
  "First class free",
  "HIIT · Yoga · Strength",
  "Brooklyn, NY",
];

export const MARQUEE_LIME = [
  "Claim your free class",
  "No card required",
  "No sales pitch",
  "Just show up",
];

export const STUDIO = {
  name: "PulseFit Studio",
  street: "214 Iron Street",
  city: "Brooklyn, NY 11211",
  phone: "(718) 555-0142",
  phoneHref: "tel:+17185550142",
  email: "hello@pulsefit.studio",
  hours: [
    { days: "Mon – Fri", time: "5:30 AM – 9:30 PM" },
    { days: "Sat – Sun", time: "7:30 AM – 7:00 PM" },
  ],
};
