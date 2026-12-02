import type { L } from "@/lib/i18n";
import type { Instructor } from "./instructors";
import { javascriptEssentials, webFoundations } from "./courses-web";
import { pythonDataAnalysis, sqlDataWrangling } from "./courses-data";
import { figmaUiDesign, uxDesignFundamentals } from "./courses-ux";

/* Course catalogue. Every textual field is bilingual ({ en, fa }); every image is a key
   declared in joorchin/assets.json and resolved with image(key). */

export type PathId = "web" | "data" | "ux";
export type Level = "Beginner" | "Intermediate";
export type LessonType = "video" | "reading" | "quiz" | "project" | "live";

export interface Lesson {
  title: L;
  type: LessonType;
  minutes: number;
  free?: boolean;
}
export interface Module {
  title: L;
  summary: L;
  lessons: Lesson[];
}
export interface Review {
  name: L;
  role: L;
  rating: number;
  date: L;
  text: L;
}
export type { Instructor };
export interface Course {
  slug: string;
  title: L;
  tagline: L;
  path: PathId;
  level: Level;
  instructor: Instructor;
  durationLabel: L;
  hours: number;
  rating: number;
  reviewCount: number;
  students: number;
  /** US dollars */
  price: number;
  originalPrice: number;
  /** image key from joorchin/assets.json */
  thumbnail: string;
  bestseller?: boolean;
  updated: L;
  /** share of reviews for 5★, 4★, 3★, 2★, 1★ in percent */
  ratingBreakdown: number[];
  outcomes: L[];
  audience: L[];
  includes: L[];
  syllabus: Module[];
  reviews: Review[];
}

export const COURSES: Course[] = [webFoundations, javascriptEssentials, pythonDataAnalysis, sqlDataWrangling, uxDesignFundamentals, figmaUiDesign];

/* ---------- helpers ---------- */

export const getCourse = (slug: string): Course | undefined => COURSES.find((c) => c.slug === slug);

export const coursesByPath = (path: PathId): Course[] => COURSES.filter((c) => c.path === path);

export function allLessons(course: Course) {
  return course.syllabus.flatMap((mod, moduleIndex) =>
    mod.lessons.map((lesson, lessonIndex) => ({ ...lesson, moduleTitle: mod.title, moduleIndex, lessonIndex })),
  );
}

export function lessonsCount(course: Course): number {
  return course.syllabus.reduce((n, mod) => n + mod.lessons.length, 0);
}

export function moduleMinutes(mod: Module): number {
  return mod.lessons.reduce((n, lesson) => n + lesson.minutes, 0);
}

/** The lesson a learner at `progress` percent should take next. */
export function nextLesson(course: Course, progress: number) {
  const all = allLessons(course);
  if (all.length === 0) return null;
  const idx = Math.min(all.length - 1, Math.floor((progress / 100) * all.length));
  return { ...all[idx], number: idx + 1, total: all.length };
}

export function discountPct(course: Course): number {
  return Math.round((1 - course.price / course.originalPrice) * 100);
}
