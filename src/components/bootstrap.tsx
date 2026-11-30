"use client";

import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { packages, processSteps, money } from "@/lib/catalog";

const gallery = [
  {
    src: "images/design.jpg",
    label: "۰۱ · طراحی",
    caption: "پلان طبقه، نمای پیشخوان و بد متریال — تا میلی‌متر.",
  },
  {
    src: "images/cafe.jpg",
    label: "۰۲ · ساخت",
    caption: "نجاری، لوله‌کشی، کاشی‌کاری و تجهیزات زیر یک برنامه واحد.",
  },
  {
    src: "images/training.jpg",
    label: "۰۳ · سرو",
    caption: "تیم شما پشت پیشخوان، تنظیم‌شده، با کیان برای سه روز اول.",
  },
];

export function Bootstrap() {
  return (
    <section id="bootstrap" className="scroll-mt-20 border-b border-ink/20">
      <div className="mx-auto max-w-[1600px] px-5 pt-16 md:px-8 md:pt-24 xl:ps-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="eyebrow text-crema">۰۳ — راه‌اندازی کافه</p>
            <h2 className="mt-4 max-w-[15ch] font-display text-[clamp(2.4rem,5.2vw,4.6rem)] leading-[1.25] font-black">
              از واحد خالی تا{" "}
              <span className="nastaliq inline-block text-crema">درِ باز</span>.
            </h2>
          </div>
          <p className="max-w-[44ch] text-[15.5px] leading-[1.9] text-ink/70">
            یک برنامه، پنج مرحله، دوازده هفته. نقشه‌ها، پیشنهاد قیمت
            تأمین‌کنندگان و برگه آموزش دست ماست؛ کلید و صف روز افتتاح دست شما.
          </p>
        </div>

        {/* process */}
        <ol className="mt-14 grid grid-cols-1 gap-px bg-ink/20 md:grid-cols-2 xl:grid-cols-5">
          {processSteps.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative flex flex-col bg-paper p-6 transition-colors duration-300 hover:bg-roast hover:text-paper md:p-7"
            >
              <div className="flex items-baseline justify-between">
                <span className="num font-display text-[42px] leading-none font-black text-crema">
                  {s.n}
                </span>
                <span className="text-[11.5px] font-medium text-ink/50 transition group-hover:text-paper/60">
                  {s.weeks}
                </span>
              </div>
              <h3 className="mt-5 font-display text-[22px] leading-[1.4] font-bold">
                {s.title}
              </h3>
              <p className="mt-3 flex-1 text-[14px] leading-[1.85] text-ink/70 transition group-hover:text-paper/75">
                {s.body}
              </p>
              <ul className="mt-5 space-y-1.5 border-t border-ink/20 pt-3 transition group-hover:border-paper/25">
                {s.deliverables.map((d) => (
                  <li
                    key={d}
                    className="flex items-center gap-2 text-[12px] font-medium text-ink/60 transition group-hover:text-paper/65"
                  >
                    <Check size={11} className="shrink-0 text-crema" />
                    {d}
                  </li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>

      {/* gallery */}
      <div className="mt-16 grid grid-cols-1 gap-px bg-ink/20 md:grid-cols-3">
        {gallery.map((g) => (
          <figure key={g.src} className="group relative overflow-hidden bg-roast">
            <img
              src={g.src}
              alt={g.caption}
              className="h-[300px] w-full object-cover opacity-95 transition-all duration-700 group-hover:scale-[1.04] group-hover:opacity-100 md:h-[360px]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-roast/90 via-roast/25 to-transparent" />
            <figcaption className="absolute inset-x-0 bottom-0 p-6 text-paper">
              <p className="text-[11.5px] font-medium text-crema-soft">{g.label}</p>
              <p className="mt-2 max-w-[34ch] font-display text-[18px] leading-[1.6]">
                {g.caption}
              </p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* packages */}
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24 xl:ps-14">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-ink/20 pb-5">
          <h3 className="font-display text-[clamp(1.9rem,3.6vw,3rem)] leading-tight font-black">
            سه راه برای افتتاح
          </h3>
          <p className="text-[12px] font-medium text-ink/55">
            بسته‌های ثابت‌قیمت · پرداخت مرحله‌ای · حاشیه سود پنهان در تجهیزات
            نیست
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
          {packages.map((p) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5 }}
              className={`flex flex-col border p-7 md:p-8 ${
                p.featured
                  ? "border-roast bg-roast text-paper lg:-mt-4 lg:mb-4"
                  : "border-ink/25 bg-paper"
              }`}
            >
              <div className="flex items-baseline justify-between gap-3">
                <h4 className="font-display text-[30px] font-bold">{p.name}</h4>
                <span
                  className={`text-[11.5px] font-medium ${
                    p.featured ? "text-crema-soft" : "text-ink/50"
                  }`}
                >
                  {p.seats}
                </span>
              </div>
              <p
                className={`mt-4 text-[14.5px] leading-[1.85] ${
                  p.featured ? "text-paper/75" : "text-ink/70"
                }`}
              >
                {p.summary}
              </p>
              <p className="mt-6 flex items-baseline gap-2">
                <span
                  className={`text-[11.5px] font-medium ${
                    p.featured ? "text-paper/55" : "text-ink/50"
                  }`}
                >
                  از
                </span>
                <span className="num font-display text-[40px] leading-none font-black">
                  {money(p.from)}
                </span>
              </p>
              <ul
                className={`mt-6 flex-1 space-y-2.5 border-t pt-5 ${
                  p.featured ? "border-paper/25" : "border-ink/20"
                }`}
              >
                {p.includes.map((it) => (
                  <li key={it} className="flex items-start gap-2.5 text-[14px]">
                    <Check size={13} className="mt-1.5 shrink-0 text-crema" />
                    <span className={p.featured ? "text-paper/85" : "text-ink/75"}>
                      {it}
                    </span>
                  </li>
                ))}
              </ul>
              <a
                href="#studio"
                className={`mt-7 block px-5 py-3.5 text-center text-[12px] font-medium transition ${
                  p.featured
                    ? "bg-paper text-ink hover:bg-crema hover:text-paper"
                    : "bg-ink text-paper hover:bg-crema"
                }`}
              >
                این بسته را برای من مشخص کنید
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
