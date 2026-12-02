import type { Metadata } from "next";
import CartView from "@/components/cart-view";

export const metadata: Metadata = {
  title: "سبد خرید",
  description: "قطعات سبد خرید خود را پیش از پرداخت بررسی کنید.",
};

export default function CartPage() {
  return (
    <div className="shell py-10 lg:py-14">
      <header className="mb-8">
        <p className="eyebrow">گام ۱ از ۲</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-4xl">سبد خرید شما</h1>
        <p className="mt-3 max-w-2xl text-sm leading-loose text-zinc-400">
          موجودی به مدت ۳۰ دقیقه برای شما نگه داشته می‌شود. تعدادها به‌صورت لحظه‌ای در هر ۳۸ شعبه
          به‌روزرسانی می‌شود.
        </p>
      </header>
      <CartView />
    </div>
  );
}
