import type { L } from "@/lib/i18n";
import type { PathId } from "./courses";

export interface LearningPath {
  id: PathId;
  slug: string;
  name: L;
  tagline: L;
  description: L;
  /** image key from joorchin/assets.json */
  image: string;
  weeks: number;
  hoursPerWeek: number;
  /** course slugs, in the order they should be taken */
  courses: string[];
  skills: L[];
  outcomes: L[];
  roles: L[];
}

const pair = (en: string[], fa: string[]): L[] => en.map((e, i) => ({ en: e, fa: fa[i] ?? e }));

export const PATHS: LearningPath[] = [
  {
    id: "web",
    slug: "web-development",
    name: { en: "Web Development", fa: "توسعه وب" },
    tagline: { en: "Build real websites and web apps, from your first tag to your first deployed project.", fa: "وب‌سایت‌ها و اپلیکیشن‌های واقعی بسازید؛ از اولین تگ تا اولین پروژهٔ منتشرشده." },
    description: {
      en: "Start with the foundations every developer needs, then add interactivity with JavaScript. By week 12 you'll have a live portfolio site, three mini projects and the vocabulary to work alongside any dev team.",
      fa: "با مبانی‌ای شروع کنید که هر توسعه‌دهنده‌ای به آن‌ها نیاز دارد و بعد با JavaScript به سایت‌تان تعامل ببخشید. تا هفتهٔ ۱۲ یک سایت نمونه‌کار آنلاین، سه مینی‌پروژه و واژگان لازم برای همکاری با هر تیم توسعه خواهید داشت.",
    },
    image: "path_web",
    weeks: 12,
    hoursPerWeek: 6,
    courses: ["web-foundations-html-css", "javascript-essentials"],
    skills: pair(["HTML5", "CSS3", "Flexbox & Grid", "JavaScript", "DOM & events", "Git & GitHub", "Responsive design", "Deploying"], ["HTML5", "CSS3", "Flexbox و Grid", "JavaScript", "DOM و رویدادها", "Git و GitHub", "طراحی واکنش‌گرا", "استقرار"]),
    outcomes: pair(
      ["Build and deploy a responsive portfolio site from scratch", "Add real interactivity with vanilla JavaScript", "Read, debug and improve code with confidence", "Use Git to track and share your work"],
      ["ساخت و انتشار یک سایت نمونه‌کار واکنش‌گرا از صفر", "افزودن تعامل واقعی با JavaScript خالص", "خواندن، اشکال‌زدایی و بهبود کد با اطمینان", "استفاده از Git برای پیگیری و به اشتراک گذاشتن کارتان"],
    ),
    roles: pair(["Junior frontend developer", "Web designer-developer", "Freelance website builder"], ["توسعه‌دهندهٔ تازه‌کار فرانت‌اند", "طراح و توسعه‌دهندهٔ وب", "سازندهٔ فریلنس وب‌سایت"]),
  },
  {
    id: "data",
    slug: "data-science",
    name: { en: "Data Science", fa: "علم داده" },
    tagline: { en: "Turn messy spreadsheets into insights with Python, SQL and clear visual stories.", fa: "با Python، SQL و روایت‌های تصویری روشن، صفحه‌گسترده‌های به‌هم‌ریخته را به بینش تبدیل کنید." },
    description: {
      en: "Learn the two most in-demand data tools — Python with pandas, and SQL — through real datasets. You'll finish with a capstone analysis you can show in interviews and the statistics literacy to back it up.",
      fa: "دو ابزار دادهٔ پرتقاضاتر را — Python با pandas و SQL — از راه مجموعه‌داده‌های واقعی یاد بگیرید. دوره را با تحلیل یک پروژهٔ پایانی تمام می‌کنید که می‌توانید در مصاحبه‌ها نشانش دهید و با سواد آماری لازم برای پشتیبانی از آن.",
    },
    image: "path_data",
    weeks: 12,
    hoursPerWeek: 7,
    courses: ["python-data-analysis", "sql-data-wrangling"],
    skills: pair(["Python", "pandas", "Jupyter", "SQL", "Joins & CTEs", "Data cleaning", "Statistics", "Visualisation"], ["Python", "pandas", "Jupyter", "SQL", "اتصال‌ها و CTEها", "پاکسازی داده", "آمار", "مصورسازی"]),
    outcomes: pair(
      ["Clean, reshape and analyse real datasets end-to-end", "Query databases directly with confident SQL", "Build clear charts that tell an honest story", "Present findings to non-technical stakeholders"],
      ["پاکسازی، بازشکل‌دهی و تحلیل یک‌سرهٔ مجموعه‌داده‌های واقعی", "کوئری مستقیم از پایگاه‌های داده با SQL مطمئن", "ساخت نمودارهای روشن که روایتی صادقانه می‌گویند", "ارائهٔ یافته‌ها به افراد غیرفنی"],
    ),
    roles: pair(["Data analyst", "Marketing analyst", "Operations analyst", "Business intelligence associate"], ["تحلیلگر داده", "تحلیلگر بازاریابی", "تحلیلگر عملیات", "کارشناس هوش تجاری"]),
  },
  {
    id: "ux",
    slug: "ux-design",
    name: { en: "UX Design", fa: "طراحی تجربه کاربری" },
    tagline: { en: "Design products people love — from research and wireframes to tested prototypes.", fa: "محصول‌هایی طراحی کنید که مردم دوستشان دارند؛ از پژوهش و وایرفریم تا نمونهٔ آزموده‌شده." },
    description: {
      en: "Learn how professional designers think, research and test, then bring your ideas to life in Figma. You'll graduate with a mentor-reviewed case study and a clickable prototype in your portfolio.",
      fa: "یاد بگیرید طراحان حرفه‌ای چطور فکر می‌کنند، پژوهش می‌کنند و آزمون می‌گیرند و بعد ایده‌هایتان را در Figma زنده کنید. با یک مطالعهٔ موردی بازبینی‌شده توسط مربی و یک نمونهٔ قابل کلیک در نمونه‌کارتان فارغ‌التحصیل می‌شوید.",
    },
    image: "path_ux",
    weeks: 10,
    hoursPerWeek: 5,
    courses: ["ux-design-fundamentals", "figma-ui-design"],
    skills: pair(["User research", "Personas", "Wireframing", "Prototyping", "Usability testing", "Figma", "Accessibility", "Design systems"], ["پژوهش کاربر", "پرسونا", "وایرفریم", "نمونه‌سازی", "آزمون کاربردپذیری", "Figma", "دسترس‌پذیری", "دیزاین‌سیستم‌ها"]),
    outcomes: pair(
      ["Run interviews and usability tests with real people", "Wireframe and prototype an app in Figma", "Design accessible, polished interfaces", "Present a complete case study to hiring managers"],
      ["اجرای مصاحبه و آزمون کاربردپذیری با افراد واقعی", "وایرفریم و نمونه‌سازی یک اپلیکیشن در Figma", "طراحی رابط‌های دسترس‌پذیر و تمیز", "ارائهٔ یک مطالعهٔ موردی کامل به مدیران استخدام"],
    ),
    roles: pair(["UX designer", "Product designer", "UX researcher", "UI designer"], ["طراح تجربه کاربری", "طراح محصول", "پژوهشگر تجربه کاربری", "طراح رابط کاربری"]),
  },
];

export const PATH_BY_ID: Record<PathId, LearningPath> = { web: PATHS[0], data: PATHS[1], ux: PATHS[2] };

export const getPath = (slug: string): LearningPath | undefined => PATHS.find((p) => p.slug === slug);
