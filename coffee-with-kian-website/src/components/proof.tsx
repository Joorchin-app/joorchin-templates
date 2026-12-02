"use client";

import { motion } from "framer-motion";
import { stats, testimonials } from "@/lib/catalog";

export function Proof() {
  return (
    <section id="proof" className="scroll-mt-20 border-b border-ink/20 bg-paper-warm">
      {/* roastery band */}
      <div className="relative overflow-hidden">
        <img
          src="images/roastery.jpg"
          alt="دستگاه برشته‌کاری استوانه‌ای در کارخانه کوچک"
          className="h-[46vh] min-h-[320px] w-full object-cover object-[50%_55%]"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-roast/85 via-roast/45 to-transparent" />
        <div className="absolute inset-0 flex items-center">
          <div className="mx-auto w-full max-w-[1600px] px-5 md:px-8 xl:ps-14">
            <p className="eyebrow text-crema-soft">۰۵ — کارخانه</p>
            <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(2.2rem,4.6vw,4.2rem)] leading-[1.3] font-black text-paper">
              ماهی دوازده تن، دو روز در هفته، بدون هیچ میان‌بری.
            </h2>
            <p className="mt-5 max-w-[52ch] text-[15px] leading-[1.9] text-paper/80">
              یک پروبات مدل ۱۹۶۸، یک رفراکتومتر و میز چشایی که هر دسته باید از
              آن عبور کند تا اجازه بسته‌بندی بگیرد. اگر امتیاز نگیرد، می‌رود
              اتاق کارکنان.
            </p>
          </div>
        </div>
      </div>

      {/* stats */}
      <div className="mx-auto max-w-[1600px] px-5 md:px-8 xl:ps-14">
        <dl className="grid grid-cols-2 gap-px border-b border-ink/20 bg-ink/20 lg:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-paper-warm px-5 py-9 text-center md:py-12"
            >
              <dt className="num font-display text-[clamp(2.4rem,4.6vw,4rem)] leading-none font-black">
                {s.value}
              </dt>
              <dd className="mt-3 text-[12px] font-medium text-ink/55">
                {s.label}
              </dd>
            </motion.div>
          ))}
        </dl>
      </div>

      {/* testimonials */}
      <div className="mx-auto max-w-[1600px] px-5 py-16 md:px-8 md:py-24 xl:ps-14">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h3 className="max-w-[20ch] font-display text-[clamp(1.9rem,3.8vw,3.2rem)] leading-[1.35] font-black">
            صاحبان کافه بعد از روز افتتاح چه می‌گویند.
          </h3>
          <p className="text-[12px] font-medium text-ink/55">
            مشتریان تأییدشده · ۲۰۱۹ تا ۲۰۲۶
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-px bg-ink/20 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="flex flex-col bg-paper-warm p-7 md:p-8"
            >
              <span className="font-display text-[54px] leading-[0.6] text-crema">
                «
              </span>
              <blockquote className="mt-4 flex-1 font-display text-[18px] leading-[1.9]">
                {t.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/20 pt-4">
                <p className="text-[14.5px] font-medium">{t.name}</p>
                <p className="mt-1 text-[11.5px] font-medium text-ink/55">
                  {t.role}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
