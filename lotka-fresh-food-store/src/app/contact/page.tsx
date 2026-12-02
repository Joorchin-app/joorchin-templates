import type { Metadata } from "next";
import Link from "next/link";
import { Camera, Clock, MapPin, Phone, Send, ShieldCheck, Store } from "lucide-react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { faNum } from "@/lib/format";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "تماس با ما",
  description: "نشانی، تلفن، ساعات کاری و فرم پیام فروشگاه لوتکا در لاهیجان.",
};

const INFO = [
  { i: MapPin, t: "نشانی فروشگاه", d: "لاهیجان، خیابان طاهرخانی، روبه‌روی پارک، پلاک ۱۴" },
  { i: Phone, t: "تلفن", d: "۰۱۳ ۴۲۲۲ ۰۰۰۰ — سفارش تلفنی از ۸ صبح" },
  { i: Clock, t: "ساعات کاری", d: "هر روز ۸ صبح تا ۱۰ شب (جمعه تا ۱۱ شب)" },
  { i: Store, t: "تحویل حضوری", d: "بدون نوبت، همراه داشتن شمارهٔ سفارش" },
];

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-12">
      <PageHero
        tone="fire"
        eyebrow="در تماس باشیم"
        title={
          <>
            تماس با <span className="outline-kraft">لوتکا</span>
          </>
        }
        lead="برای سفارش عمدهٔ رستوران، پیگیری سفارش یا هر پیشنهادی که دارید، فرم زیر را پر کنید یا مستقیم زنگ بزنید."
      />

      <div className="h-6" />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.15fr]">
        <div className="space-y-3">
          {INFO.map(({ i: Icon, t, d }) => (
            <div key={t} className="card-counter flex gap-4 p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center border border-pine bg-kraft-2 text-pine">
                <Icon size={19} />
              </span>
              <span>
                <span className="block font-bold text-pine">{t}</span>
                <span className="mt-1 block text-[0.85rem] leading-7 text-ink/70">{d}</span>
              </span>
            </div>
          ))}

          <div className="paper-grain border-2 border-pine bg-pine p-5 text-kraft">
            <h2 className="flex items-center gap-2 text-2xl text-white">
              <ShieldCheck size={20} className="text-persimmon" />
              اعتماد و اطمینان
            </h2>
            <ul className="mt-3 space-y-2 text-[0.84rem] text-kraft/80">
              <li>نماد اعتماد الکترونیکی از اتحادیهٔ کسب‌وکارهای مجازی</li>
              <li>شناسهٔ مالیاتی {faNum(411387654321)} — فاکتور رسمی برای سازمان‌ها</li>
              <li>بازگشت کالا در صورت نگهداری درست و رعایت زنجیرهٔ سرد</li>
              <li>بیش از {faNum(1240)} سفارش تحویل‌شده در شش ماه گذشته</li>
            </ul>
            <div className="mt-4 flex gap-2">
              <a href="https://instagram.com" className="btn btn-ghost !border-kraft/50 !text-kraft hover:!bg-kraft hover:!text-pine">
                <Camera size={15} />
                اینستاگرام
              </a>
              <a href="https://t.me" className="btn btn-ghost !border-kraft/50 !text-kraft hover:!bg-kraft hover:!text-pine">
                <Send size={15} />
                تلگرام
              </a>
            </div>
          </div>
        </div>

        <div>
          <ContactForm />
          <p className="mt-4 text-[0.8rem] leading-7 text-ink/60">
            برای سفارش‌های فوری، بهتر است تماس بگیرید. درخواست‌های B2B همان روز
            بررسی و پیش‌فاکتور ارسال می‌شود —{" "}
            <Link href="/services#b2b" className="font-bold text-pine underline">
              جزئیات حساب رستوران‌ها
            </Link>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
