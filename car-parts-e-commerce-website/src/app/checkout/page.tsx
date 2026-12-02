import type { Metadata } from "next";
import CheckoutView from "@/components/checkout-view";

export const metadata: Metadata = {
  title: "پرداخت امن",
  description: "سفارش خود را کامل کنید تا از نزدیک‌ترین شعبه با ارسال یک‌روزه ارسال شود.",
};

export default function CheckoutPage() {
  return (
    <div className="shell py-10 lg:py-14">
      <header className="mb-8">
        <p className="eyebrow">گام ۲ از ۲</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-4xl">پرداخت</h1>
        <p className="mt-3 max-w-2xl text-sm leading-loose text-zinc-400">
          سفارش‌های ثبت‌شده تا ساعت ۱۶ همان شب از انبار خارج می‌شوند. لینک پیگیری و تأییدیه‌ی تطبیق
          با خودروی شما برایتان ارسال می‌شود.
        </p>
      </header>
      <CheckoutView />
    </div>
  );
}
