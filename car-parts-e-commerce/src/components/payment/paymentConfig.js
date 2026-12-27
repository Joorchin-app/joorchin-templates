import { Truck, Wrench, Zap } from "lucide-react";

export const CART_STORAGE_KEY = "apex_motor_cart_v1";
export const PROMO_STORAGE_KEY = "apex_motor_promo_v1";

export function readStoredPromo() {
  try {
    const raw = localStorage.getItem(PROMO_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed && parsed.code && Number(parsed.percent) > 0) {
      return { code: String(parsed.code), percent: Number(parsed.percent) };
    }
    return null;
  } catch {
    return null;
  }
}

export const INITIAL_CART = [
  {
    id: "p-01",
    title: "فرمان اسپرت D-Cut کربن خشک با نمایشگر LED شیفت‌لایت",
    brand: "Apex Carbon",
    variant: "بافت کربن ۲×۲ • دوخت نارنجی",
    price: 48500000,
    quantity: 1,
    imageKey: "steeringWheel",
  },
  {
    id: "p-03",
    title: "کیت نورپردازی محیطی ۶۴ رنگ هوشمند فیبرنوری کامل",
    brand: "Apex Motor",
    variant: "نصب فابریک سوکت‌به‌سوکت",
    price: 16900000,
    quantity: 1,
    imageKey: "doorAmbient",
  },
];

export const DELIVERY_METHODS = [
  {
    id: "express",
    title: "ارسال اکسپرس ۲۴ ساعته",
    subtitle: "پیک اختصاصی تهران / تیپاکس بیمه‌شده شهرستان",
    price: 0,
    badge: "رایگان",
    icon: Zap,
  },
  {
    id: "install",
    title: "نصب حضوری در مرکز مهندسی اپکس موتور",
    subtitle: "تحویل قطعه + رزرو وقت نصب تخصصی در بلوار اندرزگو",
    price: 1500000,
    badge: "پیشنهادی",
    icon: Wrench,
  },
  {
    id: "standard",
    title: "پست پیشتاز ویژه",
    subtitle: "تحویل ۲ تا ۳ روز کاری با بسته‌بندی ضدضربه",
    price: 0,
    badge: "رایگان",
    icon: Truck,
  },
];

export const PAYMENT_METHODS = [
  {
    id: "shaparak",
    title: "پرداخت اینترنتی (درگاه امن شاپرک)",
    subtitle: "قابل پرداخت با تمامی کارت‌های عضو شتاب",
  },
  {
    id: "installment",
    title: "پرداخت اقساطی ۴ مرحله‌ای",
    subtitle: "بدون سود برای سفارش‌های بالای ۲۰ میلیون تومان",
  },
];

export const STEPS = [
  { id: "cart", label: "سبد خرید" },
  { id: "checkout", label: "اطلاعات ارسال و پرداخت" },
  { id: "result", label: "نتیجه سفارش" },
];

export function readStoredCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return null;
    const normalized = parsed
      .filter((item) => item && item.id != null && item.title && Number(item.price) >= 0)
      .map((item) => ({
        id: item.id,
        title: item.title,
        brand: item.brand || "Apex Motor",
        variant: item.variant || item.finish || item.category || "نصب فابریک",
        price: Number(item.price) || 0,
        quantity: Math.max(1, Number(item.quantity) || 1),
        imageKey: item.imageKey || "steeringWheel",
      }));
    return normalized.length > 0 ? normalized : null;
  } catch {
    return null;
  }
}
