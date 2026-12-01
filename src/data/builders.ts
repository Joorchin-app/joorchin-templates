import { bi } from "@/lib/i18n";
import type { Lesson, LessonType, Module, Review } from "./courses";

/** Compact builders for bilingual syllabus content. */
function lesson(type: LessonType, en: string, fa: string, minutes: number, free = false): Lesson {
  return { title: bi(en, fa), type, minutes, ...(free ? { free: true } : {}) };
}

export const lv = (en: string, fa: string, minutes: number, free = false) => lesson("video", en, fa, minutes, free);
export const lr = (en: string, fa: string, minutes: number) => lesson("reading", en, fa, minutes);
export const lq = (en: string, fa: string, minutes: number) => lesson("quiz", en, fa, minutes);
export const lp = (en: string, fa: string, minutes: number) => lesson("project", en, fa, minutes);
export const ll = (en: string, fa: string, minutes: number) => lesson("live", en, fa, minutes);

export const mod = (en: string, fa: string, summaryEn: string, summaryFa: string, lessons: Lesson[]): Module => ({
  title: bi(en, fa),
  summary: bi(summaryEn, summaryFa),
  lessons,
});

export const review = (nameEn: string, nameFa: string, roleEn: string, roleFa: string, rating: number, dateEn: string, dateFa: string, textEn: string, textFa: string): Review => ({
  name: bi(nameEn, nameFa),
  role: bi(roleEn, roleFa),
  rating,
  date: bi(dateEn, dateFa),
  text: bi(textEn, textFa),
});

/** `bi` for every item of a list. */
export const list = (pairs: [string, string][]): { en: string; fa: string }[] => pairs.map(([en, fa]) => bi(en, fa));
