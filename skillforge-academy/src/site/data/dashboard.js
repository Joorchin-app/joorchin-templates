import { bi } from "@/site/lib/i18n";
const enfa = (en, fa) => bi(en, fa);
const STUDENT = {
  name: enfa("Maya", "\u0645\u0627\u06CC\u0627"),
  fullName: enfa("Maya Thompson", "\u0645\u0627\u06CC\u0627 \u062A\u0627\u0645\u0633\u0648\u0646"),
  goal: enfa("Switch into a data analyst role", "\u062A\u063A\u06CC\u06CC\u0631 \u0634\u063A\u0644 \u0628\u0647 \u062A\u062D\u0644\u06CC\u0644\u06AF\u0631 \u062F\u0627\u062F\u0647"),
  streak: 14,
  memberSince: enfa("January 2026", "\u062F\u06CC \u06F1\u06F4\u06F0\u06F4"),
  today: enfa("Wednesday, 11 March", "\u0686\u0647\u0627\u0631\u0634\u0646\u0628\u0647\u060C \u06F2\u06F0 \u0627\u0633\u0641\u0646\u062F \u06F1\u06F4\u06F0\u06F4")
};
const SEED_ENROLLMENTS = [
  { slug: "python-data-analysis", enrolledAt: "2026-01-12T09:00:00.000Z", progress: 68 },
  { slug: "sql-data-wrangling", enrolledAt: "2026-02-03T09:00:00.000Z", progress: 35 }
];
const STATS = { hours: 36.5, lessons: 31 };
const PY = "python-data-analysis";
const SQL = "sql-data-wrangling";
const item = (id, courseSlug, type, minutes, en, fa, timeEn, timeFa) => ({
  id,
  courseSlug,
  type,
  minutes,
  title: enfa(en, fa),
  time: enfa(timeEn, timeFa)
});
const SCHEDULE = [
  {
    label: enfa("Today", "\u0627\u0645\u0631\u0648\u0632"),
    date: enfa("Wed 11 Mar", "\u06F2\u06F0 \u0627\u0633\u0641\u0646\u062F"),
    today: true,
    items: [
      item("u1", PY, "video", 16, "Turning charts into insights", "\u062A\u0628\u062F\u06CC\u0644 \u0646\u0645\u0648\u062F\u0627\u0631\u0647\u0627 \u0628\u0647 \u0628\u06CC\u0646\u0634", "6:00 PM", "\u06F1\u06F8:\u06F0\u06F0"),
      item("u2", SQL, "video", 18, "Joining three or more tables", "\u0627\u062A\u0635\u0627\u0644 \u0633\u0647 \u062C\u062F\u0648\u0644 \u06CC\u0627 \u0628\u06CC\u0634\u062A\u0631", "7:30 PM", "\u06F1\u06F9:\u06F3\u06F0")
    ]
  },
  {
    label: enfa("Tomorrow", "\u0641\u0631\u062F\u0627"),
    date: enfa("Thu 12 Mar", "\u06F2\u06F1 \u0627\u0633\u0641\u0646\u062F"),
    items: [
      item("u3", PY, "video", 18, "Averages, spread & outliers", "\u0645\u06CC\u0627\u0646\u06AF\u06CC\u0646\u200C\u0647\u0627\u060C \u067E\u0631\u0627\u06A9\u0646\u062F\u06AF\u06CC \u0648 \u062F\u0627\u062F\u0647\u200C\u0647\u0627\u06CC \u067E\u0631\u062A", "8:00 AM", "\u06F0\u06F8:\u06F0\u06F0"),
      item("u4", PY, "live", 45, "Live office hours with Dr. Okafor", "\u062C\u0644\u0633\u0647\u0654 \u0632\u0646\u062F\u0647\u0654 \u0631\u0641\u0639 \u0627\u0634\u06A9\u0627\u0644 \u0628\u0627 \u062F\u06A9\u062A\u0631 \u0627\u0648\u06A9\u0627\u0641\u0648\u0631", "7:00 PM", "\u06F1\u06F9:\u06F0\u06F0")
    ]
  },
  { label: enfa("Friday", "\u062C\u0645\u0639\u0647"), date: enfa("13 Mar", "\u06F2\u06F2 \u0627\u0633\u0641\u0646\u062F"), items: [item("u5", SQL, "project", 45, "Exercise: customers, orders & products", "\u062A\u0645\u0631\u06CC\u0646: \u0645\u0634\u062A\u0631\u06CC\u0627\u0646\u060C \u0633\u0641\u0627\u0631\u0634\u200C\u0647\u0627 \u0648 \u0645\u062D\u0635\u0648\u0644\u0627\u062A", "6:00 PM", "\u06F1\u06F8:\u06F0\u06F0")] },
  {
    label: enfa("Saturday", "\u0634\u0646\u0628\u0647"),
    date: enfa("14 Mar", "\u06F2\u06F3 \u0627\u0633\u0641\u0646\u062F"),
    items: [
      item("u6", PY, "project", 90, "Project: analyse city bike-share data", "\u067E\u0631\u0648\u0698\u0647: \u062A\u062D\u0644\u06CC\u0644 \u062F\u0627\u062F\u0647\u0654 \u062F\u0648\u0686\u0631\u062E\u0647\u200C\u0647\u0627\u06CC \u0627\u0634\u062A\u0631\u0627\u06A9\u06CC \u0634\u0647\u0631", "10:30 AM", "\u06F1\u06F0:\u06F3\u06F0"),
      item("u7", SQL, "video", 18, "GROUP BY & HAVING", "GROUP BY \u0648 HAVING", "1:00 PM", "\u06F1\u06F3:\u06F0\u06F0")
    ]
  },
  { label: enfa("Sunday", "\u06CC\u06A9\u0634\u0646\u0628\u0647"), date: enfa("15 Mar", "\u06F2\u06F4 \u0627\u0633\u0641\u0646\u062F"), items: [], rest: true },
  { label: enfa("Monday", "\u062F\u0648\u0634\u0646\u0628\u0647"), date: enfa("16 Mar", "\u06F2\u06F5 \u0627\u0633\u0641\u0646\u062F"), items: [item("u8", PY, "video", 15, "Correlation vs. causation", "\u0647\u0645\u0628\u0633\u062A\u06AF\u06CC \u062F\u0631 \u0628\u0631\u0627\u0628\u0631 \u0639\u0644\u06CC\u062A", "6:30 PM", "\u06F1\u06F8:\u06F3\u06F0")] },
  { label: enfa("Tuesday", "\u0633\u0647\u200C\u0634\u0646\u0628\u0647"), date: enfa("17 Mar", "\u06F2\u06F6 \u0627\u0633\u0641\u0646\u062F"), items: [item("u9", SQL, "video", 20, "CASE statements & pivoting", "\u062F\u0633\u062A\u0648\u0631\u0627\u062A CASE \u0648 pivot", "6:00 PM", "\u06F1\u06F8:\u06F0\u06F0")] }
];
const UPCOMING_LESSONS = SCHEDULE.flatMap((d) => d.items.map((i) => ({ ...i, label: d.label, today: Boolean(d.today) }))).slice(0, 6);
const day = (label, done, today = false) => ({ label, done, today });
const WEEKLY_GOAL = {
  targetDays: 5,
  days: {
    en: [day("M", true), day("T", true), day("W", true, true), day("T", false), day("F", false), day("S", false), day("S", false)],
    fa: [day("\u0634", false), day("\u06CC", true), day("\u062F", true), day("\u0633", false), day("\u0686", true, true), day("\u067E", false), day("\u062C", false)]
  }
};
const ACHIEVEMENTS = [
  { id: "streak", name: enfa("Two-week streak", "\u062F\u0648 \u0647\u0641\u062A\u0647 \u067E\u06CC\u0627\u067E\u06CC"), description: enfa("Learned 14 days in a row", "\u06F1\u06F4 \u0631\u0648\u0632 \u067E\u06CC\u0627\u067E\u06CC \u06CC\u0627\u062F\u06AF\u06CC\u0631\u06CC"), icon: "flame", unlocked: true },
  { id: "ship", name: enfa("First project", "\u0627\u0648\u0644\u06CC\u0646 \u067E\u0631\u0648\u0698\u0647"), description: enfa("Finished the coffee shop analysis", "\u062A\u0645\u0627\u0645 \u06A9\u0631\u062F\u0646 \u062A\u062D\u0644\u06CC\u0644 \u06A9\u0627\u0641\u0647"), icon: "rocket", unlocked: true },
  { id: "quiz", name: enfa("Quiz whiz", "\u0642\u0647\u0631\u0645\u0627\u0646 \u0622\u0632\u0645\u0648\u0646"), description: enfa("9/10 on groupby puzzles", "\u06F9 \u0627\u0632 \u06F1\u06F0 \u062F\u0631 \u0645\u0639\u0645\u0627\u0647\u0627\u06CC groupby"), icon: "award", unlocked: true },
  { id: "early", name: enfa("Early bird", "\u0633\u062D\u0631\u062E\u06CC\u0632"), description: enfa("Finish a lesson before 8 AM", "\u062A\u0645\u0627\u0645 \u06A9\u0631\u062F\u0646 \u06CC\u06A9 \u062F\u0631\u0633 \u0642\u0628\u0644 \u0627\u0632 \u06F8 \u0635\u0628\u062D"), icon: "sunrise", unlocked: false },
  { id: "capstone", name: enfa("Capstone ready", "\u0622\u0645\u0627\u062F\u0647\u0654 \u067E\u0627\u06CC\u0627\u0646\u06CC"), description: enfa("Reach 90% of Python", "\u0631\u0633\u06CC\u062F\u0646 \u0628\u0647 \u06F9\u06F0\u066A \u062F\u0648\u0631\u0647\u0654 Python"), icon: "chart", unlocked: false },
  { id: "path", name: enfa("Path finisher", "\u067E\u0627\u06CC\u0627\u0646\u200C\u062F\u0647\u0646\u062F\u0647\u0654 \u0645\u0633\u06CC\u0631"), description: enfa("Complete a full learning path", "\u062A\u0645\u0627\u0645 \u06A9\u0631\u062F\u0646 \u06CC\u06A9 \u0645\u0633\u06CC\u0631 \u06A9\u0627\u0645\u0644"), icon: "trophy", unlocked: false }
];
const activity = (kind, textEn, textFa, metaEn, metaFa) => ({ kind, text: enfa(textEn, textFa), meta: enfa(metaEn, metaFa) });
const RECENT_ACTIVITY = [
  activity("lesson", "Completed 'Grouping & aggregating'", "\xAB\u06AF\u0631\u0648\u0647\u200C\u0628\u0646\u062F\u06CC \u0648 \u062A\u062C\u0645\u06CC\u0639\xBB \u0631\u0627 \u062A\u0645\u0627\u0645 \u06A9\u0631\u062F\u06CC\u062F", "Python for Data Analysis \xB7 2 hours ago", "Python \u0628\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644 \u062F\u0627\u062F\u0647 \xB7 \u06F2 \u0633\u0627\u0639\u062A \u067E\u06CC\u0634"),
  activity("quiz", "Passed quiz 'groupby puzzles' \u2014 9/10", "\u0622\u0632\u0645\u0648\u0646 \xAB\u0645\u0639\u0645\u0627\u0647\u0627\u06CC groupby\xBB \u0631\u0627 \u06AF\u0630\u0631\u0627\u0646\u062F\u06CC\u062F \u2014 \u06F9 \u0627\u0632 \u06F1\u06F0", "Python for Data Analysis \xB7 Yesterday", "Python \u0628\u0631\u0627\u06CC \u062A\u062D\u0644\u06CC\u0644 \u062F\u0627\u062F\u0647 \xB7 \u062F\u06CC\u0631\u0648\u0632"),
  activity("enroll", "Enrolled in SQL & Data Wrangling", "\u062F\u0631 \xABSQL \u0648 \u0622\u0645\u0627\u062F\u0647\u200C\u0633\u0627\u0632\u06CC \u062F\u0627\u062F\u0647\xBB \u062B\u0628\u062A\u200C\u0646\u0627\u0645 \u06A9\u0631\u062F\u06CC\u062F", "Data Science path \xB7 Monday", "\u0645\u0633\u06CC\u0631 \u0639\u0644\u0645 \u062F\u0627\u062F\u0647 \xB7 \u062F\u0648\u0634\u0646\u0628\u0647"),
  activity("cert", "Earned certificate: Coding Basics Starter", "\u06AF\u0648\u0627\u0647\u06CC\u0646\u0627\u0645\u0647\u0654 \xAB\u0645\u0628\u0627\u0646\u06CC \u06A9\u062F\u0646\u0648\u06CC\u0633\u06CC\xBB \u0631\u0627 \u06AF\u0631\u0641\u062A\u06CC\u062F", "February 2026", "\u0628\u0647\u0645\u0646 \u06F1\u06F4\u06F0\u06F4")
];
const RECOMMENDED_SLUGS = ["web-foundations-html-css", "ux-design-fundamentals"];
const CERTIFICATES = [{ id: "starter", title: enfa("Coding Basics Starter", "\u0645\u0628\u0627\u0646\u06CC \u06A9\u062F\u0646\u0648\u06CC\u0633\u06CC"), issued: enfa("Feb 2026", "\u0628\u0647\u0645\u0646 \u06F1\u06F4\u06F0\u06F4"), hours: 2 }];
export {
  ACHIEVEMENTS,
  CERTIFICATES,
  RECENT_ACTIVITY,
  RECOMMENDED_SLUGS,
  SCHEDULE,
  SEED_ENROLLMENTS,
  STATS,
  STUDENT,
  UPCOMING_LESSONS,
  WEEKLY_GOAL
};
