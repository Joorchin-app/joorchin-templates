import { bi, type L } from "@/lib/i18n";
import type { LessonType } from "./courses";

/* Mock data for the student dashboard. The sample student is a Data Science learner,
   so Web Development and UX courses still show their "Enroll Now" state.

   Persian dates use the Solar Hijri calendar and the Iranian week (Saturday first);
   11 March 2026 = 20 Esfand 1404. Times are 24-hour in Persian. */

const enfa = (en: string, fa: string): L => bi(en, fa);

export const STUDENT = {
  name: enfa("Maya", "مایا"),
  fullName: enfa("Maya Thompson", "مایا تامسون"),
  goal: enfa("Switch into a data analyst role", "تغییر شغل به تحلیلگر داده"),
  streak: 14,
  memberSince: enfa("January 2026", "دی ۱۴۰۴"),
  today: enfa("Wednesday, 11 March", "چهارشنبه، ۲۰ اسفند ۱۴۰۴"),
};

export const SEED_ENROLLMENTS: { slug: string; enrolledAt: string; progress: number }[] = [
  { slug: "python-data-analysis", enrolledAt: "2026-01-12T09:00:00.000Z", progress: 68 },
  { slug: "sql-data-wrangling", enrolledAt: "2026-02-03T09:00:00.000Z", progress: 35 },
];

export const STATS = { hours: 36.5, lessons: 31 };

export interface ScheduledItem {
  id: string;
  courseSlug: string;
  title: L;
  type: LessonType;
  time: L;
  minutes: number;
}
export interface DayPlan {
  label: L;
  date: L;
  today?: boolean;
  rest?: boolean;
  items: ScheduledItem[];
}
export interface UpcomingItem extends ScheduledItem {
  label: L;
  today: boolean;
}

const PY = "python-data-analysis";
const SQL = "sql-data-wrangling";
const item = (id: string, courseSlug: string, type: LessonType, minutes: number, en: string, fa: string, timeEn: string, timeFa: string): ScheduledItem => ({
  id,
  courseSlug,
  type,
  minutes,
  title: enfa(en, fa),
  time: enfa(timeEn, timeFa),
});

export const SCHEDULE: DayPlan[] = [
  {
    label: enfa("Today", "امروز"),
    date: enfa("Wed 11 Mar", "۲۰ اسفند"),
    today: true,
    items: [
      item("u1", PY, "video", 16, "Turning charts into insights", "تبدیل نمودارها به بینش", "6:00 PM", "۱۸:۰۰"),
      item("u2", SQL, "video", 18, "Joining three or more tables", "اتصال سه جدول یا بیشتر", "7:30 PM", "۱۹:۳۰"),
    ],
  },
  {
    label: enfa("Tomorrow", "فردا"),
    date: enfa("Thu 12 Mar", "۲۱ اسفند"),
    items: [
      item("u3", PY, "video", 18, "Averages, spread & outliers", "میانگین‌ها، پراکندگی و داده‌های پرت", "8:00 AM", "۰۸:۰۰"),
      item("u4", PY, "live", 45, "Live office hours with Dr. Okafor", "جلسهٔ زندهٔ رفع اشکال با دکتر اوکافور", "7:00 PM", "۱۹:۰۰"),
    ],
  },
  { label: enfa("Friday", "جمعه"), date: enfa("13 Mar", "۲۲ اسفند"), items: [item("u5", SQL, "project", 45, "Exercise: customers, orders & products", "تمرین: مشتریان، سفارش‌ها و محصولات", "6:00 PM", "۱۸:۰۰")] },
  {
    label: enfa("Saturday", "شنبه"),
    date: enfa("14 Mar", "۲۳ اسفند"),
    items: [
      item("u6", PY, "project", 90, "Project: analyse city bike-share data", "پروژه: تحلیل دادهٔ دوچرخه‌های اشتراکی شهر", "10:30 AM", "۱۰:۳۰"),
      item("u7", SQL, "video", 18, "GROUP BY & HAVING", "GROUP BY و HAVING", "1:00 PM", "۱۳:۰۰"),
    ],
  },
  { label: enfa("Sunday", "یکشنبه"), date: enfa("15 Mar", "۲۴ اسفند"), items: [], rest: true },
  { label: enfa("Monday", "دوشنبه"), date: enfa("16 Mar", "۲۵ اسفند"), items: [item("u8", PY, "video", 15, "Correlation vs. causation", "همبستگی در برابر علیت", "6:30 PM", "۱۸:۳۰")] },
  { label: enfa("Tuesday", "سه‌شنبه"), date: enfa("17 Mar", "۲۶ اسفند"), items: [item("u9", SQL, "video", 20, "CASE statements & pivoting", "دستورات CASE و pivot", "6:00 PM", "۱۸:۰۰")] },
];

export const UPCOMING_LESSONS: UpcomingItem[] = SCHEDULE.flatMap((d) => d.items.map((i) => ({ ...i, label: d.label, today: Boolean(d.today) }))).slice(0, 6);

/* Three of five days done, today (Wednesday) included. The lists are not aligned index-for-index:
   English weeks start on Monday, Persian weeks on Saturday. */
export interface GoalDay {
  label: string;
  done: boolean;
  today?: boolean;
}
const day = (label: string, done: boolean, today = false): GoalDay => ({ label, done, today });

export const WEEKLY_GOAL = {
  targetDays: 5,
  days: {
    en: [day("M", true), day("T", true), day("W", true, true), day("T", false), day("F", false), day("S", false), day("S", false)],
    fa: [day("ش", false), day("ی", true), day("د", true), day("س", false), day("چ", true, true), day("پ", false), day("ج", false)],
  },
};

export type AchievementIcon = "flame" | "rocket" | "award" | "sunrise" | "chart" | "trophy";

export const ACHIEVEMENTS: { id: string; name: L; description: L; icon: AchievementIcon; unlocked: boolean }[] = [
  { id: "streak", name: enfa("Two-week streak", "دو هفته پیاپی"), description: enfa("Learned 14 days in a row", "۱۴ روز پیاپی یادگیری"), icon: "flame", unlocked: true },
  { id: "ship", name: enfa("First project", "اولین پروژه"), description: enfa("Finished the coffee shop analysis", "تمام کردن تحلیل کافه"), icon: "rocket", unlocked: true },
  { id: "quiz", name: enfa("Quiz whiz", "قهرمان آزمون"), description: enfa("9/10 on groupby puzzles", "۹ از ۱۰ در معماهای groupby"), icon: "award", unlocked: true },
  { id: "early", name: enfa("Early bird", "سحرخیز"), description: enfa("Finish a lesson before 8 AM", "تمام کردن یک درس قبل از ۸ صبح"), icon: "sunrise", unlocked: false },
  { id: "capstone", name: enfa("Capstone ready", "آمادهٔ پایانی"), description: enfa("Reach 90% of Python", "رسیدن به ۹۰٪ دورهٔ Python"), icon: "chart", unlocked: false },
  { id: "path", name: enfa("Path finisher", "پایان‌دهندهٔ مسیر"), description: enfa("Complete a full learning path", "تمام کردن یک مسیر کامل"), icon: "trophy", unlocked: false },
];

export interface Activity {
  text: L;
  meta: L;
  kind: "lesson" | "quiz" | "enroll" | "cert";
}
const activity = (kind: Activity["kind"], textEn: string, textFa: string, metaEn: string, metaFa: string): Activity => ({ kind, text: enfa(textEn, textFa), meta: enfa(metaEn, metaFa) });

export const RECENT_ACTIVITY: Activity[] = [
  activity("lesson", "Completed 'Grouping & aggregating'", "«گروه‌بندی و تجمیع» را تمام کردید", "Python for Data Analysis · 2 hours ago", "Python برای تحلیل داده · ۲ ساعت پیش"),
  activity("quiz", "Passed quiz 'groupby puzzles' — 9/10", "آزمون «معماهای groupby» را گذراندید — ۹ از ۱۰", "Python for Data Analysis · Yesterday", "Python برای تحلیل داده · دیروز"),
  activity("enroll", "Enrolled in SQL & Data Wrangling", "در «SQL و آماده‌سازی داده» ثبت‌نام کردید", "Data Science path · Monday", "مسیر علم داده · دوشنبه"),
  activity("cert", "Earned certificate: Coding Basics Starter", "گواهینامهٔ «مبانی کدنویسی» را گرفتید", "February 2026", "بهمن ۱۴۰۴"),
];

export const RECOMMENDED_SLUGS = ["web-foundations-html-css", "ux-design-fundamentals"];

export const CERTIFICATES = [{ id: "starter", title: enfa("Coding Basics Starter", "مبانی کدنویسی"), issued: enfa("Feb 2026", "بهمن ۱۴۰۴"), hours: 2 }];
