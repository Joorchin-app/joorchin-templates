/* آستانه‌ها و هزینه‌ها بر حسب «سنت»؛ در نمایش به تومان تبدیل می‌شوند.
   مقادیر برای بازار ایران بازتنظیم شده‌اند: ارسال رایگان بالای ۳ میلیون تومان. */
export const FREE_SHIPPING_THRESHOLD_CENTS = 30000;
export const GROUND_SHIPPING_CENTS = 2500;
export const EXPRESS_SHIPPING_CENTS = 7000;
export const TAX_RATE = 0.0825;
export const TAX_LABEL = "مالیات بر ارزش افزوده (۸٫۲۵٪)";

import { formatToman } from "@/lib/format";

export type ShippingMethod = "ground" | "express" | "pickup";

export const SHIPPING_LABELS: Record<ShippingMethod, string> = {
  ground: "پست پیشتاز (۲ تا ۵ روز کاری)",
  express: "ارسال اکسپرس یک‌روزه",
  pickup: "تحویل حضوری از شعبه — رایگان",
};

export const SHIPPING_HINTS: Record<ShippingMethod, string> = {
  ground: `برای سفارش‌های بالای ${formatToman(FREE_SHIPPING_THRESHOLD_CENTS)} رایگان است`,
  express: "سفارش تا ساعت ۱۶ ثبت شود، فردا در انبار شماست",
  pickup: "از نزدیک‌ترین شعبه‌ی ۳۸ گانه‌ی ما تحویل بگیرید",
};

export function shippingCentsFor(method: ShippingMethod, subtotalCents: number): number {
  if (method === "pickup") return 0;
  if (method === "express") return subtotalCents > 0 ? EXPRESS_SHIPPING_CENTS : 0;
  if (subtotalCents === 0) return 0;
  return subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS ? 0 : GROUND_SHIPPING_CENTS;
}

export function taxCentsFor(subtotalCents: number) {
  return Math.round(subtotalCents * TAX_RATE);
}

export function orderNumber() {
  const stamp = Date.now().toString(36).toUpperCase().slice(-6);
  const noise = Math.floor(Math.random() * 1296)
    .toString(36)
    .toUpperCase()
    .padStart(2, "0");
  return `APX-${stamp}${noise}`;
}
