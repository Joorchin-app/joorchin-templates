import { useMemo } from "react";
import { image } from "@/lib/images";
import { makeFormatters, useLang } from "./i18n.jsx";

/* ------------------------------------------------------------------ */
/* Managed images (declared in joorchin/assets.json)                   */
/* ------------------------------------------------------------------ */

const CLASS_IMAGE_KEYS = {
  burn45: "class_burn45",
  boxburn: "class_boxburn",
  powerflow: "class_powerflow",
  restore: "class_restore",
  liftlab: "class_liftlab",
  ironhour: "class_ironhour",
};
const COACH_IMAGE_KEYS = { marcus: "coach_marcus", jade: "coach_jade", kai: "coach_kai", sofia: "coach_sofia" };
const RESULT_IMAGE_KEYS = {
  daniel: { before: "result_daniel_before", after: "result_daniel_after" },
  sasha: { before: "result_sasha_before", after: "result_sasha_after" },
  linda: { before: "result_linda_before", after: "result_linda_after" },
};

const mapValues = (obj, fn) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, fn(v)]));

export const HERO_POSTER = image("hero_poster");
export const BOOKING_BG = image("booking_bg");
export const CLASS_IMAGES = mapValues(CLASS_IMAGE_KEYS, image);
export const COACH_IMAGES = mapValues(COACH_IMAGE_KEYS, image);
export const RESULT_IMAGES = mapValues(RESULT_IMAGE_KEYS, (pair) => ({ before: image(pair.before), after: image(pair.after) }));

/** Looping hero video (streamed from Pexels; the declared poster image is the fallback). */
export const MEDIA = { heroVideo: "https://videos.pexels.com/video-files/9943811/9943811-hd_1920_1080_24fps.mp4" };

/* ------------------------------------------------------------------ */
/* Language-agnostic facts                                             */
/* ------------------------------------------------------------------ */

export const CATEGORY_OF = {
  burn45: "HIIT",
  boxburn: "HIIT",
  powerflow: "Yoga",
  restore: "Yoga",
  liftlab: "Strength",
  ironhour: "Strength",
};
const CAPACITY = { HIIT: 18, Yoga: 18, Strength: 12 };

/** [day (Mon=0), time, classId, coachId, spots left] */
const SPEC = [
  [0, "06:00", "burn45", "jade", 3], [0, "07:15", "liftlab", "marcus", 5], [0, "12:15", "powerflow", "sofia", 8],
  [0, "17:30", "boxburn", "kai", 0], [0, "18:45", "ironhour", "marcus", 4], [0, "20:00", "restore", "sofia", 11],
  [1, "06:00", "powerflow", "sofia", 6], [1, "07:00", "boxburn", "kai", 7], [1, "12:00", "burn45", "jade", 2],
  [1, "17:30", "liftlab", "marcus", 3], [1, "18:30", "burn45", "jade", 0], [1, "19:45", "restore", "sofia", 14],
  [2, "06:00", "burn45", "jade", 5], [2, "07:15", "ironhour", "kai", 6], [2, "12:15", "restore", "sofia", 12],
  [2, "17:30", "powerflow", "sofia", 4], [2, "18:45", "boxburn", "kai", 2], [2, "20:00", "liftlab", "marcus", 7],
  [3, "06:00", "boxburn", "jade", 9], [3, "07:00", "powerflow", "sofia", 10], [3, "12:00", "liftlab", "marcus", 6],
  [3, "17:30", "burn45", "jade", 1], [3, "18:45", "ironhour", "marcus", 0], [3, "20:00", "restore", "sofia", 13],
  [4, "06:00", "burn45", "jade", 4], [4, "07:15", "liftlab", "marcus", 8], [4, "12:15", "boxburn", "kai", 6],
  [4, "17:30", "powerflow", "sofia", 9], [4, "18:30", "ironhour", "kai", 5],
  [5, "08:00", "burn45", "jade", 0], [5, "09:15", "ironhour", "marcus", 3], [5, "10:30", "powerflow", "sofia", 5],
  [5, "11:45", "boxburn", "kai", 7],
  [6, "09:00", "restore", "sofia", 15], [6, "10:15", "liftlab", "marcus", 9], [6, "11:30", "burn45", "jade", 6],
];

export const SCHEDULE = SPEC.map(([day, time, classId, coachId, spots]) => ({
  id: `${day}-${time.replace(":", "")}`,
  day,
  time,
  classId,
  coachId,
  spots,
  capacity: CAPACITY[CATEGORY_OF[classId]],
}));

/* ------------------------------------------------------------------ */
/* Localised site data hook                                             */
/* ------------------------------------------------------------------ */

export function useSite() {
  const { lang, t, dir, isFa, setLang, toggle } = useLang();
  const f = useMemo(() => makeFormatters(lang), [lang]);

  const classes = useMemo(
    () =>
      t.classes.items.map((c) => ({
        ...c,
        image: CLASS_IMAGES[c.id],
        room: t.rooms[c.category],
        categoryLabel: t.categories[c.category],
        levelLabel: t.levels[c.level - 1],
      })),
    [t],
  );
  const classMap = useMemo(() => Object.fromEntries(classes.map((c) => [c.id, c])), [classes]);

  const coaches = useMemo(() => t.coaches.items.map((c) => ({ ...c, image: COACH_IMAGES[c.id] })), [t]);
  const coachMap = useMemo(() => Object.fromEntries(coaches.map((c) => [c.id, c])), [coaches]);

  const schedule = useMemo(() => SCHEDULE.map((s) => ({ ...s, room: t.rooms[CATEGORY_OF[s.classId]] })), [t]);
  const sessionMap = useMemo(() => Object.fromEntries(schedule.map((s) => [s.id, s])), [schedule]);

  const stories = useMemo(
    () => t.results.items.map((s) => ({ ...s, before: RESULT_IMAGES[s.id].before, after: RESULT_IMAGES[s.id].after })),
    [t],
  );

  return { lang, t, dir, isFa, setLang, toggle, f, classes, classMap, coaches, coachMap, schedule, sessionMap, stories, plans: t.pricing.items };
}
