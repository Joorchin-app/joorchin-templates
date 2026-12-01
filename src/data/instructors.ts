import { bi, type L } from "@/lib/i18n";

export interface Instructor {
  name: L;
  title: L;
  bio: L;
  highlights: L[];
  stats: { courses: number; students: number; rating: number };
}

/** Instructors referenced by course content below. */
export const INSTRUCTORS = {
  priya: {
    name: bi("Priya Raman", "پریا رامان"),
    title: bi("Senior Frontend Engineer & Mentor", "مهندس ارشد فرانت‌اند و مربی"),
    bio: bi(
      "Priya has spent a decade building websites and design systems for e-commerce and nonprofit teams. She has taught more than 15,000 beginners to write their first line of HTML and is known for turning confusing CSS concepts into simple, visual explanations. When she's not coding, she's sketching layout ideas in coffee shops.",
      "پریا یک دهه است که برای تیم‌های فروشگاهی و غیرانتفاعی وب‌سایت و دیزاین‌سیستم می‌سازد. او به بیش از ۱۵ هزار تازه‌کار یاد داده است اولین خط HTML‌شان را بنویسند و به توضیح‌های ساده و تصویری‌اش برای مفاهیم گیج‌کنندهٔ CSS معروف است. وقتی کد نمی‌نویسد، ایده‌های چیدمان را در کافه‌ها روی کاغذ می‌کشد.",
    ),
    highlights: [
      bi("10 years in frontend engineering", "۱۰ سال تجربهٔ مهندسی فرانت‌اند"),
      bi("15,400+ students taught", "آموزش به بیش از ۱۵٬۴۰۰ دانشجو"),
      bi("Writes the 'CSS in Plain English' newsletter", "نویسندهٔ خبرنامهٔ «CSS به زبان ساده»"),
    ],
    stats: { courses: 3, students: 15400, rating: 4.8 },
  },
  marcus: {
    name: bi("Marcus Chen", "مارکوس چن"),
    title: bi("JavaScript Developer & Bootcamp Lead", "توسعه‌دهندهٔ JavaScript و مدیر آموزش بوت‌کمپ"),
    bio: bi(
      "Marcus is a JavaScript developer and former lead instructor at a top-rated coding bootcamp. He has reviewed thousands of beginner projects and knows exactly where new coders get stuck. His lessons are short, practical and packed with the kind of tips you'd get from a patient senior colleague.",
      "مارکوس توسعه‌دهندهٔ JavaScript و مدرس ارشد پیشین یکی از بوت‌کمپ‌های معروف کدنویسی است. او هزاران پروژهٔ تازه‌کارها را بازبینی کرده و دقیقاً می‌داند کجا گیر می‌کنند. درس‌هایش کوتاه و کاربردی‌اند و پر از نکته‌هایی که از یک همکار باتجربه و صبور یاد می‌گیرید.",
    ),
    highlights: [
      bi("Former lead instructor at a top-rated bootcamp", "مدرس ارشد پیشین یک بوت‌کمپ معروف"),
      bi("23,100+ students taught", "آموزش به بیش از ۲۳٬۱۰۰ دانشجو"),
      bi("Has shipped apps used by millions", "ساخت اپلیکیشن‌هایی با میلیون‌ها کاربر"),
    ],
    stats: { courses: 4, students: 23100, rating: 4.9 },
  },
  amara: {
    name: bi("Dr. Amara Okafor", "دکتر آمارا اوکافور"),
    title: bi("Data Scientist & Educator", "دانشمند داده و مدرس"),
    bio: bi(
      "Amara is a data scientist with a PhD in statistics and eight years of experience turning messy data into decisions for retail and healthcare companies. She believes data skills should be for everyone, and her teaching style is warm, visual and refreshingly jargon-free.",
      "آمارا دانشمند داده است؛ دکترای آمار دارد و هشت سال است که در شرکت‌های خرده‌فروشی و سلامت، داده‌های به‌هم‌ریخته را به تصمیم تبدیل می‌کند. او باور دارد مهارت‌های داده باید برای همه باشد و شیوهٔ آموزشش گرم، تصویری و به‌طور شگفت‌انگیزی خالی از اصطلاحات پیچیده است.",
    ),
    highlights: [
      bi("PhD in Statistics", "دکترای آمار"),
      bi("8 years as a practising data scientist", "۸ سال کار به‌عنوان دانشمند داده"),
      bi("18,900+ students taught", "آموزش به بیش از ۱۸٬۹۰۰ دانشجو"),
    ],
    stats: { courses: 2, students: 18900, rating: 4.8 },
  },
  lucas: {
    name: bi("Lucas Ferreira", "لوکاس فریرا"),
    title: bi("Analytics Engineer", "مهندس تحلیل داده"),
    bio: bi(
      "Lucas is an analytics engineer who has written more SQL than he'd like to admit. He has helped dozens of teams become self-serve with their data and loves teaching the 'aha' moments that make databases finally click.",
      "لوکاس مهندس تحلیل داده است و بیش‌ازحد SQL نوشته است. او به ده‌ها تیم کمک کرده تا پاسخ سؤال‌های داده‌ای‌شان را خودشان پیدا کنند و لذت‌بخش بودن لحظه‌های «آهان!» را دوست دارد؛ همان لحظه‌ای که پایگاه داده بالاخره برایتان جا می‌افتد.",
    ),
    highlights: [
      bi("Analytics engineer at a fintech scale-up", "مهندس تحلیل داده در یک شرکت فین‌تک در حال رشد"),
      bi("9,800+ students taught", "آموزش به بیش از ۹٬۸۰۰ دانشجو"),
      bi("Creator of the SQL Playground", "سازندهٔ «SQL Playground»"),
    ],
    stats: { courses: 2, students: 9800, rating: 4.7 },
  },
  sofia: {
    name: bi("Sofia Lindqvist", "سوفیا لیندکویست"),
    title: bi("Senior Product Designer", "طراح ارشد محصول"),
    bio: bi(
      "Sofia is a senior product designer who has shipped products used by millions across Europe. She is passionate about making UX research approachable for beginners and mentors career switchers through every cohort.",
      "سوفیا طراح ارشد محصول است و محصولاتی ساخته که میلیون‌ها نفر در اروپا از آن‌ها استفاده می‌کنند. او می‌خواهد پژوهش تجربه کاربری برای تازه‌کارها ساده باشد و در هر دوره به افرادی که می‌خواهند شغل‌شان را عوض کنند، مربی‌گری می‌کند.",
    ),
    highlights: [
      bi("12 years in product design", "۱۲ سال تجربهٔ طراحی محصول"),
      bi("15,600+ students taught", "آموزش به بیش از ۱۵٬۶۰۰ دانشجو"),
      bi("Mentor to 300+ career switchers", "مربی بیش از ۳۰۰ نفر که شغل‌شان را عوض کرده‌اند"),
    ],
    stats: { courses: 3, students: 15600, rating: 4.9 },
  },
  jamal: {
    name: bi("Jamal Carter", "جمال کارتر"),
    title: bi("UX Lead & Figma Community Advocate", "سرپرست تجربه کاربری و سفیر جامعهٔ Figma"),
    bio: bi(
      "Jamal is a UX lead and Figma community advocate who has run design teams at startups and agencies. He is known for generous, specific design critiques and for teaching Figma in a way that feels like playing.",
      "جمال سرپرست تجربه کاربری و سفیر جامعهٔ Figma است و تیم‌های طراحی استارتاپ‌ها و آژانس‌ها را مدیریت کرده است. او به بازخوردهای دقیق و بخشنده‌اش معروف است و Figma را طوری آموزش می‌دهد که انگار بازی می‌کنید.",
    ),
    highlights: [
      bi("UX lead at a design agency", "سرپرست تجربه کاربری در یک آژانس طراحی"),
      bi("7,400+ students taught", "آموزش به بیش از ۷٬۴۰۰ دانشجو"),
      bi("Figma Community Advocate", "سفیر جامعهٔ Figma"),
    ],
    stats: { courses: 2, students: 7400, rating: 4.7 },
  },
} satisfies Record<string, Instructor>;

export type InstructorKey = keyof typeof INSTRUCTORS;
