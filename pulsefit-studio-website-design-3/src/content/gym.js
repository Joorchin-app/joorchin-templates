/**
 * Structured gym content. Every human-readable string lives in
 * src/locales/{en,fa}.json and is looked up by these ids, so this file
 * only holds ids, numbers, image keys and schedule data.
 */

/** Monday-first week. Index 0 = Monday. */
export const DAY_KEYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"];

export const CAPACITY = { HIIT: 18, Yoga: 18, Strength: 12 };
export const ROOM_KEY = { HIIT: "pit", Yoga: "loft", Strength: "iron" };

export const STUDIO_CONTACT = {
  phoneHref: "+17185550142",
  emailHref: "hello@pulsefit.studio",
};

export const CLASSES = [
  { id: "burn45", category: "HIIT", level: 3, duration: 45, kcal: [650, 800], image: "class-burn45", coach: "jade" },
  { id: "boxburn", category: "HIIT", level: 2, duration: 50, kcal: [550, 700], image: "class-boxburn", coach: "kai" },
  { id: "powerflow", category: "Yoga", level: 2, duration: 60, kcal: [350, 450], image: "class-powerflow", coach: "sofia" },
  { id: "restore", category: "Yoga", level: 1, duration: 50, kcal: [150, 250], image: "class-restore", coach: "sofia" },
  { id: "liftlab", category: "Strength", level: 1, duration: 55, kcal: [350, 450], image: "class-liftlab", coach: "marcus" },
  { id: "ironhour", category: "Strength", level: 3, duration: 60, kcal: [450, 600], image: "class-ironhour", coach: "marcus" },
];

export const TRAINERS = [
  { id: "marcus", years: 12, image: "trainer-marcus", accent: "volt", handle: "@marcus.lifts", certs: ["CSCS", "USAW L2", "FMS"] },
  { id: "jade", years: 8, image: "trainer-jade", accent: "blaze", handle: "@jade.brings.heat", certs: ["NASM-CPT", "PN Level 1"] },
  { id: "kai", years: 10, image: "trainer-kai", accent: "blaze", handle: "@kai.throws", certs: ["USA Boxing L2", "ACE-CPT"] },
  { id: "sofia", years: 9, image: "trainer-sofia", accent: "volt", handle: "@sofia.flows", certs: ["E-RYT 500", "Yin Certified"] },
];

export const PLANS = [
  { id: "dropin", price: 28, annual: null, featured: false },
  { id: "monthly", price: 129, annual: 109, featured: true },
  { id: "unlimited", price: 189, annual: 159, featured: false },
];

export const STORIES = [
  { id: "daniel", age: 34, since: 2023, classId: "burn45", before: "story-daniel-before", after: "story-daniel-after" },
  { id: "sasha", age: 29, since: 2022, classId: "boxburn", before: "story-sasha-before", after: "story-sasha-after" },
  { id: "linda", age: 52, since: 2023, classId: "liftlab", before: "story-linda-before", after: "story-linda-after" },
];

/** [dayIndex, time, classId, coachId, spotsLeft] */
const RAW_SCHEDULE = [
  [0, "06:00", "burn45", "jade", 3],
  [0, "07:15", "liftlab", "marcus", 5],
  [0, "12:15", "powerflow", "sofia", 8],
  [0, "17:30", "boxburn", "kai", 0],
  [0, "18:45", "ironhour", "marcus", 4],
  [0, "20:00", "restore", "sofia", 11],
  [1, "06:00", "powerflow", "sofia", 6],
  [1, "07:00", "boxburn", "kai", 7],
  [1, "12:00", "burn45", "jade", 2],
  [1, "17:30", "liftlab", "marcus", 3],
  [1, "18:30", "burn45", "jade", 0],
  [1, "19:45", "restore", "sofia", 14],
  [2, "06:00", "burn45", "jade", 5],
  [2, "07:15", "ironhour", "kai", 6],
  [2, "12:15", "restore", "sofia", 12],
  [2, "17:30", "powerflow", "sofia", 4],
  [2, "18:45", "boxburn", "kai", 2],
  [2, "20:00", "liftlab", "marcus", 7],
  [3, "06:00", "boxburn", "jade", 9],
  [3, "07:00", "powerflow", "sofia", 10],
  [3, "12:00", "liftlab", "marcus", 6],
  [3, "17:30", "burn45", "jade", 1],
  [3, "18:45", "ironhour", "marcus", 0],
  [3, "20:00", "restore", "sofia", 13],
  [4, "06:00", "burn45", "jade", 4],
  [4, "07:15", "liftlab", "marcus", 8],
  [4, "12:15", "boxburn", "kai", 6],
  [4, "17:30", "powerflow", "sofia", 9],
  [4, "18:30", "ironhour", "kai", 5],
  [5, "08:00", "burn45", "jade", 0],
  [5, "09:15", "ironhour", "marcus", 3],
  [5, "10:30", "powerflow", "sofia", 5],
  [5, "11:45", "boxburn", "kai", 7],
  [6, "09:00", "restore", "sofia", 15],
  [6, "10:15", "liftlab", "marcus", 9],
  [6, "11:30", "burn45", "jade", 6],
];

export const SCHEDULE = RAW_SCHEDULE.map(([day, time, classId, coachId, spots]) => ({
  id: `${day}-${time.replace(":", "")}`,
  day,
  time,
  classId,
  coachId,
  spots,
}));

export const CLASS_BY_ID = Object.fromEntries(CLASSES.map((c) => [c.id, c]));
export const TRAINER_BY_ID = Object.fromEntries(TRAINERS.map((t) => [t.id, t]));
export const PLAN_BY_ID = Object.fromEntries(PLANS.map((p) => [p.id, p]));
export const SESSION_BY_ID = Object.fromEntries(SCHEDULE.map((s) => [s.id, s]));

/** Derived room/capacity for a session, based on its class category. */
export function sessionMeta(session) {
  const cls = CLASS_BY_ID[session.classId];
  return {
    ...session,
    cls,
    category: cls.category,
    roomKey: ROOM_KEY[cls.category],
    capacity: CAPACITY[cls.category],
  };
}
