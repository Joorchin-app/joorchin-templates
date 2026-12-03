import { javascriptEssentials, webFoundations } from "./courses-web";
import { pythonDataAnalysis, sqlDataWrangling } from "./courses-data";
import { figmaUiDesign, uxDesignFundamentals } from "./courses-ux";
const COURSES = [webFoundations, javascriptEssentials, pythonDataAnalysis, sqlDataWrangling, uxDesignFundamentals, figmaUiDesign];
const getCourse = (slug) => COURSES.find((c) => c.slug === slug);
const coursesByPath = (path) => COURSES.filter((c) => c.path === path);
function allLessons(course) {
  return course.syllabus.flatMap(
    (mod, moduleIndex) => mod.lessons.map((lesson, lessonIndex) => ({ ...lesson, moduleTitle: mod.title, moduleIndex, lessonIndex }))
  );
}
function lessonsCount(course) {
  return course.syllabus.reduce((n, mod) => n + mod.lessons.length, 0);
}
function moduleMinutes(mod) {
  return mod.lessons.reduce((n, lesson) => n + lesson.minutes, 0);
}
function nextLesson(course, progress) {
  const all = allLessons(course);
  if (all.length === 0) return null;
  const idx = Math.min(all.length - 1, Math.floor(progress / 100 * all.length));
  return { ...all[idx], number: idx + 1, total: all.length };
}
function discountPct(course) {
  return Math.round((1 - course.price / course.originalPrice) * 100);
}
export {
  COURSES,
  allLessons,
  coursesByPath,
  discountPct,
  getCourse,
  lessonsCount,
  moduleMinutes,
  nextLesson
};
