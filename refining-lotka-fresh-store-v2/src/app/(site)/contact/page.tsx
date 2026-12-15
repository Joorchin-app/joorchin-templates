import type { Metadata } from "next";
import { Clock, MapPin, Phone } from "lucide-react";
import ContactForm from "@/components/site/ContactForm";
import Reveal from "@/components/site/Reveal";
import { getSiteConfig } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "تماس" };

export default async function ContactPage() {
  const site = await getSiteConfig();

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:py-14">
      <header className="border-b-4 border-pine pb-8">
        <span className="eyebrow text-persimmon">تماس</span>
        <h1 className="mt-3 max-w-3xl font-display text-[clamp(1.9rem,4.6vw,3.2rem)] leading-[1.2] text-pine">
          زنگ بزنید یا پیام بگذارید
        </h1>
        <p className="mt-4 max-w-2xl text-[0.97rem] leading-8 text-ink-soft">
          برای سفارش‌های خاص، هماهنگی تحویل و پرسش دربارهٔ بار تازه، در خدمتیم.
        </p>
      </header>

      <div className="mt-9 grid gap-8 lg:grid-cols-12">
        <Reveal className="lg:col-span-5">
          <ul className="grid gap-3">
            <li className="flex gap-4 border border-kraft-line bg-kraft/60 p-5">
              <MapPin size={20} className="mt-1 shrink-0 text-persimmon" />
              <div>
                <span className="eyebrow text-ink-faint">نشانی</span>
                <p className="mt-2 text-[0.93rem] leading-7 text-ink">{site.address}</p>
              </div>
            </li>
            <li className="flex gap-4 border border-kraft-line bg-kraft/60 p-5">
              <Phone size={20} className="mt-1 shrink-0 text-persimmon" />
              <div>
                <span className="eyebrow text-ink-faint">تلفن پیشخوان</span>
                <a
                  href={`tel:${site.phoneHref}`}
                  className="mt-2 block font-display text-lg text-pine hover:text-persimmon-deep"
                  dir="ltr"
                >
                  {site.phone}
                </a>
              </div>
            </li>
            <li className="flex gap-4 border border-kraft-line bg-kraft/60 p-5">
              <Clock size={20} className="mt-1 shrink-0 text-persimmon" />
              <div>
                <span className="eyebrow text-ink-faint">ساعت کاری</span>
                <p className="mt-2 text-[0.93rem] leading-7 text-ink">{site.hours}</p>
              </div>
            </li>
          </ul>

          <div className="mt-4 overflow-hidden border border-kraft-line">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/gallery-shop.jpg"
              alt={`مغازهٔ لوتکا در ${site.city}`}
              loading="lazy"
              decoding="async"
              className="aspect-[3/2] w-full object-cover"
            />
          </div>
        </Reveal>

        <Reveal delay={0.08} className="lg:col-span-7">
          <div className="border border-kraft-line bg-paper p-6 sm:p-8">
            <h2 className="font-display text-xl text-pine">فرم تماس</h2>
            <p className="mt-2 mb-6 text-sm text-ink-soft">
              پیام‌ها در پنل مدیریت لوتکا ثبت می‌شوند.
            </p>
            <ContactForm />
          </div>
        </Reveal>
      </div>
    </div>
  );
}
