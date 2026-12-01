import type { ImageKey } from "./images";

export type Language = "en" | "fa";
export type Category = "all" | "fish" | "chicken" | "meat";
export type Product = {
  id: string;
  nameEn: string;
  nameFa: string;
  category: Exclude<Category, "all">;
  descriptionEn: string;
  descriptionFa: string;
  originEn: string;
  originFa: string;
  imageKey: ImageKey;
  weight: string;
  weightFa: string;
  price: number;
  oldPrice: number | null;
  badge: "bestseller" | "fresh" | "popular" | "value";
  featured: boolean;
  inStock: boolean;
};

export const seedProducts: Product[] = [
  { id: "atlantic-salmon", nameEn: "Atlantic Salmon Fillet", nameFa: "فیله سالمون آتلانتیک", category: "fish", descriptionEn: "Rich, buttery salmon, hand-cut and carefully pin-boned. A beautiful source of omega-3, ready for a quick pan-sear or a slow weekend roast. Delivered chilled, never frozen.", descriptionFa: "سالمون خوش‌طعم و لطیف، با برش دستی و بدون تیغ. سرشار از امگا ۳ و آماده برای یک وعده سالم. به‌صورت سرد و هرگز منجمدنشده تحویل داده می‌شود.", originEn: "Responsibly farmed in Norway", originFa: "پرورش مسئولانه در نروژ", imageKey: "salmon", weight: "500 g", weightFa: "۵۰۰ گرم", price: 69, oldPrice: 79, badge: "bestseller", featured: true, inStock: true },
  { id: "chicken-breast", nameEn: "Fresh Chicken Breast", nameFa: "سینه مرغ تازه", category: "chicken", descriptionEn: "Tender, boneless, skinless chicken breasts. Raised with care and prepared fresh for your everyday favorites, from comforting stews to a simple grilled dinner.", descriptionFa: "سینه مرغ نرم و تازه، بدون پوست و استخوان. با دقت آماده شده برای غذاهای روزانه شما؛ از خورش‌های خانگی تا مرغ گریل‌شده.", originEn: "Locally raised in the UAE", originFa: "پرورش محلی در امارات", imageKey: "chicken", weight: "500 g", weightFa: "۵۰۰ گرم", price: 32, oldPrice: null, badge: "fresh", featured: true, inStock: true },
  { id: "ribeye-steak", nameEn: "Grass-Fed Ribeye Steak", nameFa: "استیک ریب‌آی گوساله", category: "meat", descriptionEn: "Beautifully marbled, grass-fed ribeye with deep, honest flavor. Expertly trimmed and cut thick for a restaurant-worthy steak at your own table.", descriptionFa: "ریب‌آی گوساله علف‌خوار با بافت مرمری و طعمی غنی. با برش حرفه‌ای و ضخامت مناسب برای تجربه یک استیک عالی در خانه.", originEn: "Grass-fed beef from Australia", originFa: "گوشت گوساله علف‌خوار از استرالیا", imageKey: "steak", weight: "400 g", weightFa: "۴۰۰ گرم", price: 89, oldPrice: null, badge: "popular", featured: true, inStock: true },
  { id: "king-prawns", nameEn: "Jumbo King Prawns", nameFa: "میگوی شاهی درشت", category: "fish", descriptionEn: "Sweet, succulent king prawns, expertly cleaned and ready to cook. A little garlic, a squeeze of lemon, and dinner is something special.", descriptionFa: "میگوی شاهی درشت، شیرین و آبدار؛ پاک‌شده و آماده پخت. با کمی سیر و آب‌لیمو، یک شام فوق‌العاده آماده کنید.", originEn: "Responsibly sourced in the Arabian Gulf", originFa: "صید مسئولانه از خلیج فارس", imageKey: "shrimp", weight: "500 g", weightFa: "۵۰۰ گرم", price: 55, oldPrice: 65, badge: "fresh", featured: true, inStock: true },
  { id: "salmon-family", nameEn: "Salmon Family Box", nameFa: "بسته خانوادگی سالمون", category: "fish", descriptionEn: "All the goodness of our Atlantic salmon in a generous family-sized pack. Four hand-cut portions for a nourishing meal together. Delivered chilled.", descriptionFa: "تمام خوبی‌های سالمون آتلانتیک در یک بسته خانوادگی. چهار برش تازه برای یک وعده سالم و دورهمی. تحویل به‌صورت سرد.", originEn: "Responsibly farmed in Norway", originFa: "پرورش مسئولانه در نروژ", imageKey: "salmon", weight: "1 kg", weightFa: "۱ کیلوگرم", price: 129, oldPrice: 138, badge: "value", featured: false, inStock: true },
  { id: "chicken-family", nameEn: "Chicken Breast Family Pack", nameFa: "بسته خانوادگی سینه مرغ", category: "chicken", descriptionEn: "Our tender, boneless chicken breasts in an everyday family pack. Freshly prepared and portioned for easy meal prep throughout your week.", descriptionFa: "سینه مرغ نرم و بدون استخوان در بسته خانوادگی. تازه و آماده برای برنامه غذایی سالم در طول هفته.", originEn: "Locally raised in the UAE", originFa: "پرورش محلی در امارات", imageKey: "chicken", weight: "1 kg", weightFa: "۱ کیلوگرم", price: 59, oldPrice: 64, badge: "value", featured: false, inStock: true },
  { id: "ribeye-weekend", nameEn: "Weekend Ribeye Box", nameFa: "بسته آخر هفته ریب‌آی", category: "meat", descriptionEn: "A generous selection of our beautifully marbled grass-fed ribeye. Made for sharing, weekend barbecues, and the people you love feeding.", descriptionFa: "انتخابی سخاوتمندانه از ریب‌آی گوساله علف‌خوار. مناسب مهمانی، کباب آخر هفته و عزیزانی که دوست دارید برایشان غذا بپزید.", originEn: "Grass-fed beef from Australia", originFa: "گوشت گوساله علف‌خوار از استرالیا", imageKey: "steak", weight: "800 g", weightFa: "۸۰۰ گرم", price: 169, oldPrice: 178, badge: "value", featured: false, inStock: true },
  { id: "prawns-family", nameEn: "King Prawns Sharing Pack", nameFa: "بسته خانوادگی میگوی شاهی", category: "fish", descriptionEn: "A generous pack of sweet king prawns, cleaned and ready for the pan. Perfect for a fragrant family rice dish or a seafood feast.", descriptionFa: "بسته بزرگ میگوی شاهی تازه، پاک‌شده و آماده پخت. عالی برای میگوپلو یا یک مهمانی دریایی.", originEn: "Responsibly sourced in the Arabian Gulf", originFa: "صید مسئولانه از خلیج فارس", imageKey: "shrimp", weight: "1 kg", weightFa: "۱ کیلوگرم", price: 99, oldPrice: 110, badge: "value", featured: false, inStock: true }
];

export const deliveryAreas = ["Dubai Marina", "Downtown Dubai", "Jumeirah", "Business Bay", "Jumeirah Village Circle", "Al Barsha", "Dubai Hills", "Palm Jumeirah"];
export const deliveryAreasFa: Record<string, string> = { "Dubai Marina": "دبی مارینا", "Downtown Dubai": "داون‌تاون دبی", "Jumeirah": "جمیرا", "Business Bay": "بیزنس بی", "Jumeirah Village Circle": "جمیرا ویلج سیرکل", "Al Barsha": "البرشا", "Dubai Hills": "دبی هیلز", "Palm Jumeirah": "پالم جمیرا" };
export const deliverySlots = ["09:00 – 12:00", "12:00 – 15:00", "15:00 – 18:00", "18:00 – 21:00"];
export const FREE_DELIVERY = 200;
export const DELIVERY_FEE = 15;
export function deliveryDates() {
  return Array.from({ length: 5 }, (_, i) => {
    const date = new Date(Date.now() + (i + 1) * 86400000);
    return new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Dubai", year: "numeric", month: "2-digit", day: "2-digit" }).format(date);
  });
}
export function normalizePhone(phone: string) {
  const digits = phone.replace(/[۰-۹]/g, (c) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(c))).replace(/\D/g, "");
  if (digits.startsWith("00971")) return digits.slice(2);
  if (/^05\d{8}$/.test(digits)) return `971${digits.slice(1)}`;
  return digits;
}
export function money(value: number, lang: Language) {
  return `${new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-AE", { maximumFractionDigits: 0 }).format(value)} ${lang === "fa" ? "درهم" : "AED"}`;
}
