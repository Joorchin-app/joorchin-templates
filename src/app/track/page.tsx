import type { Metadata } from "next";
import TrackOrderView from "@/components/track-order-view";

export const metadata: Metadata = {
  title: "پیگیری سفارش",
  description: "شماره سفارش خود را وارد کنید تا وضعیت لحظه‌ای ارسال را ببینید.",
};

export default function TrackPage() {
  return (
    <div className="shell py-12 lg:py-16">
      <header className="max-w-2xl">
        <p className="eyebrow">پیگیری سفارش</p>
        <h1 className="display mt-2 text-3xl text-white sm:text-4xl">قطعات من کجاست؟</h1>
        <p className="mt-3 text-sm leading-loose text-zinc-400">
          سفارش‌ها به‌طور میانگین ۴۲ دقیقه در صف برداشت می‌مانند. شماره سفارش را وارد کنید تا دقیقاً
          ببینید کجاست.
        </p>
      </header>

      <div className="mt-8 max-w-2xl">
        <TrackOrderView />
      </div>

      <section className="mt-14 grid gap-4 sm:grid-cols-3">
        {[
          {
            title: "زمان‌های محدودیت ثبت",
            body: "ساعت ۱۶ برای ارسال همان روز. سفارش‌های اکسپرس همیشه اول از همه برداشت می‌شوند.",
          },
          {
            title: "ارسال چندپارتی",
            body: "اگر یک ردیف در شعبه‌ی دیگری باشد، بدون هزینه‌ی اضافه جداگانه ارسال می‌کنیم تا سفارش معطل نشود.",
          },
          {
            title: "مشکل در تحویل",
            body: "آسیب‌دیده یا ناقص؟ به ایمیل تأییدیه عکس بفرستید و همان روز جایگزین ارسال می‌شود.",
          },
        ].map((item) => (
          <div key={item.title} className="card p-6">
            <h2 className="display text-sm text-white">{item.title}</h2>
            <p className="mt-2 text-sm leading-loose text-zinc-400">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
