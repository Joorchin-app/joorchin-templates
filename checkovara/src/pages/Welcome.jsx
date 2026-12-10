/**
 * معرفی چکوارا — صفحهٔ برند: قهرمان با ماسکات، چهار ارزش برند، روند کار و دعوت به اقدام.
 */

import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { createEntity } from "@/api/joorchin";
import { ArrowLeft, BellRing, CalendarDays, CheckCircle2, MousePointerClick, ReceiptText, Star } from "lucide-react";
import { ChequePreview } from "@/components/cheques/ChequePreview.jsx";
import { Reveal, RevealItem } from "@/components/motion/Reveal.jsx";
import { EASE_OUT } from "@/components/motion/presets.js";
import { buttonVariants } from "@/components/ui/button";
import { BRAND, BRAND_ASSETS, BRAND_PILLARS } from "@/lib/brand";
import { BANKS } from "@/lib/cheques";
import { faNum } from "@/lib/fa-num";
import { addDaysToKey, todayKey } from "@/lib/jalali";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

const STEPS = [
  {
    icon: ReceiptText,
    title: "چک را ثبت کن",
    body: "مبلغ، طرف حساب و سررسید؛ مبلغ به حروف و پیش‌نمایش چک خودکار ساخته می‌شود.",
  },
  {
    icon: CalendarDays,
    title: "سررسیدها را ببین",
    body: "تقویم شمسی و خط زمانی ۳۰ روزه نشان می‌دهد کِی چه مبلغی می‌آید یا می‌رود.",
  },
  {
    icon: MousePointerClick,
    title: "با یک کلیک ببند",
    body: "پاس شد، برگشتی یا باطل؛ داشبورد و جریان نقدی همان لحظه به‌روز می‌شوند.",
  },
];

const FACTS = [
  { value: "۱۰۰٪", label: "تقویم شمسی" },
  { value: faNum(BANKS.length), label: "بانک ایرانی آماده" },
  { value: "۱ کلیک", label: "تغییر وضعیت هر چک" },
  { value: "خودکار", label: "مبلغ به حروف" },
];

function FloatingBadge({ className, icon, title, subtitle, tone = "brand", delay = 0 }) {
  const Icon = icon;
  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay, type: "spring", stiffness: 200, damping: 18 }}
      className={cn(
        "absolute z-20 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-white/90 px-3 py-2.5 shadow-lg backdrop-blur",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-9 place-items-center rounded-xl",
          tone === "brand" ? "bg-brand-600 text-white" : "bg-state-warning text-navy-900",
        )}
      >
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <span className="leading-tight">
        <span className="block text-xs font-black">{title}</span>
        <span className="block text-[11px] text-muted-foreground">{subtitle}</span>
      </span>
    </motion.div>
  );
}

export default function Welcome() {
  const [inquiryState, setInquiryState] = useState("");
  async function sendInquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    setInquiryState("sending");
    try {
      await createEntity("inquiry", {
        name: String(data.name ?? "").trim(),
        message: String(data.message ?? "").trim(),
      });
      setInquiryState("sent");
      form.reset();
    } catch {
      setInquiryState("error");
    }
  }
  usePageTitle("معرفی");
  const sampleDue = addDaysToKey(todayKey(), 30);

  return (
    <div className="space-y-20 sm:space-y-28">
      {/* ───────────── قهرمان ───────────── */}
      <section className="relative grid items-center gap-10 pt-4 lg:grid-cols-2 [&>*]:min-w-0">
        <div className="relative z-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT }}
            className="inline-flex items-center gap-2 rounded-full border border-border/70 bg-white px-3 py-1.5 text-xs font-bold shadow-sm"
          >
            <Star aria-hidden="true" className="size-3.5 fill-star text-star" />
            دفترچهٔ چک هوشمند برای ایرانی‌ها
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08, duration: 0.6, ease: EASE_OUT }}
            className="mt-5 text-4xl font-black leading-[1.25] tracking-tight sm:text-6xl sm:leading-[1.2]"
          >
            <span className="relative inline-block">
              انقلاب
              <motion.svg
                aria-hidden="true"
                viewBox="0 0 200 20"
                className="absolute -bottom-2 start-0 h-3 w-full text-brand-500"
                preserveAspectRatio="none"
              >
                <motion.path
                  d="M2 14 C 50 4, 120 4, 198 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="6"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ delay: 0.6, duration: 0.8, ease: "easeInOut" }}
                />
              </motion.svg>
            </span>{" "}
            در مدیریت چک
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16, duration: 0.6, ease: EASE_OUT }}
            className="mt-5 max-w-lg text-base leading-8 text-neutral-600 sm:text-lg sm:leading-9"
          >
            دفتر و ماشین‌حساب را کنار بگذار. {BRAND.name} چک‌های دریافتی و پرداختی‌ات را یک‌جا نگه می‌دارد،
            سررسیدها را روی تقویم شمسی نشانت می‌دهد و نمی‌گذارد هیچ چکی از قلم بیفتد.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.24, duration: 0.6, ease: EASE_OUT }}
            className="mt-8 flex flex-wrap gap-3"
          >
            <Link to="/cheques?new=1" className={cn(buttonVariants(), "h-12 rounded-full px-6 text-base")}>
              ثبت اولین چک
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Link>
            <Link to="/" className={cn(buttonVariants({ variant: "outline" }), "h-12 rounded-full px-6 text-base")}>
              ورود به داشبورد
            </Link>
          </motion.div>
          <ul className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-neutral-600">
            {["روی موبایل و دسکتاپ", "بدون نصب", "کاملاً فارسی"].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <CheckCircle2 aria-hidden="true" className="size-4 text-brand-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto w-full max-w-lg">
          <div aria-hidden="true" className="absolute inset-6 rounded-full bg-brand-200/50 blur-3xl" />
          <div aria-hidden="true" className="cv-dots absolute -inset-4 rounded-[3rem] opacity-50 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
          <Star aria-hidden="true" className="cv-spin-slow absolute end-6 top-10 z-10 size-7 fill-star text-star" />
          <Star aria-hidden="true" className="cv-spin-slow absolute bottom-24 start-2 z-10 size-4 fill-star/80 text-star/80" />
          <motion.img
            src={BRAND_ASSETS.logoVertical}
            alt={`${BRAND.name} — ${BRAND.tagline}`}
            width={720}
            height={774}
            fetchPriority="high"
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.1, type: "spring", stiffness: 110, damping: 16 }}
            className="cv-float relative z-10 mx-auto w-[88%] select-none"
            draggable="false"
          />
          <FloatingBadge
            className="end-0 top-[38%] sm:-end-6"
            icon={CheckCircle2}
            title="چک پاس شد!"
            subtitle="۱۲۰ میلیون تومان"
            delay={0.7}
          />
          <FloatingBadge
            className="start-0 top-[18%] sm:-start-8"
            icon={BellRing}
            tone="warning"
            title="سررسید فردا"
            subtitle="شرکت بازرگانی پویا"
            delay={0.9}
          />
        </div>
      </section>

      {/* ───────────── ارزش‌ها ───────────── */}
      <section>
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-black text-brand-700">چرا {BRAND.name}؟</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">چهار دلیل برای خداحافظی با دفتر چک</h2>
        </div>
        <Reveal inView className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {BRAND_PILLARS.map((pillar) => (
            <RevealItem
              key={pillar.key}
              className="group relative overflow-hidden rounded-[1.75rem] border border-border/70 bg-white p-6 shadow-sm transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-md"
            >
              <span aria-hidden="true" className="absolute -end-10 -top-10 size-32 rounded-full bg-brand-50 transition-transform duration-500 group-hover:scale-125" />
              <span className="relative grid size-16 place-items-center rounded-2xl bg-white shadow-md ring-1 ring-border/60 transition-transform duration-300 group-hover:-rotate-6">
                <img src={pillar.icon} alt="" width={40} height={40} loading="lazy" className="max-h-9 w-auto" />
              </span>
              <h3 className="relative mt-5 text-lg font-black">{pillar.title}</h3>
              <p className="relative mt-2 text-sm leading-7 text-muted-foreground">{pillar.body}</p>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ───────────── روند کار ───────────── */}
      <section className="grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] [&>*]:min-w-0">
        <div>
          <p className="text-sm font-black text-brand-700">ساده مثل یک، دو، سه</p>
          <h2 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">از ثبت تا پاس شدن، همه زیر نظر</h2>
          <Reveal as="ol" inView className="mt-8 space-y-3">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <RevealItem
                  as="li"
                  key={step.title}
                  className="flex gap-4 rounded-[1.5rem] border border-border/70 bg-white p-5 shadow-sm"
                >
                  <span className="relative grid size-12 shrink-0 place-items-center rounded-2xl bg-navy-900 text-white">
                    <Icon aria-hidden="true" className="size-5" />
                    <span className="absolute -end-1.5 -top-1.5 grid size-6 place-items-center rounded-full bg-star text-[11px] font-black text-white ring-2 ring-white">
                      {faNum(index + 1)}
                    </span>
                  </span>
                  <div>
                    <h3 className="font-black">{step.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{step.body}</p>
                  </div>
                </RevealItem>
              );
            })}
          </Reveal>
        </div>

        <motion.div
          initial={{ opacity: 0, rotate: -4, y: 30 }}
          whileInView={{ opacity: 1, rotate: -2, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ type: "spring", stiffness: 90, damping: 16 }}
          className="relative mx-auto w-full max-w-md"
        >
          <div aria-hidden="true" className="absolute inset-2 translate-y-4 rotate-3 rounded-2xl bg-brand-100 sm:inset-0 sm:translate-x-4" />
          <ChequePreview
            direction="in"
            amount={250000000}
            counterparty="شرکت فناوری داده‌کاوان"
            bank="بانک پاسارگاد"
            number="778154"
            dueDate={sampleDue}
            className="relative"
          />
        </motion.div>
      </section>

      {/* ───────────── اعداد ───────────── */}
      <section className="cv-navy-card relative overflow-hidden rounded-[2rem] px-6 py-10 text-white sm:px-10">
        <div aria-hidden="true" className="cv-dots-light absolute inset-0 opacity-60" />
        <Reveal inView className="relative grid grid-cols-2 gap-6 lg:grid-cols-4">
          {FACTS.map((fact) => (
            <RevealItem key={fact.label} className="text-center">
              <p className="text-3xl font-black tabular-nums sm:text-4xl">{fact.value}</p>
              <p className="mt-1 text-sm font-semibold text-white/70">{fact.label}</p>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ───────────── دعوت پایانی ───────────── */}
      <section className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-white p-8 text-center shadow-sm sm:p-12">
        <div aria-hidden="true" className="absolute -bottom-32 left-1/2 size-96 -translate-x-1/2 rounded-full bg-brand-100/70 blur-3xl" />
        <motion.img
          src={BRAND_ASSETS.logoVerticalCompact}
          alt=""
          width={276}
          height={289}
          loading="lazy"
          initial={{ opacity: 0, scale: 0.85 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 140, damping: 14 }}
          className="relative mx-auto w-44 sm:w-52"
        />
        <h2 className="relative mt-4 text-2xl font-black tracking-tight sm:text-3xl">آماده‌ای انقلاب کنی، رفیق؟</h2>
        <p className="relative mx-auto mt-2 max-w-md text-sm leading-7 text-muted-foreground">
          اولین چک را همین حالا ثبت کن؛ کمتر از یک دقیقه طول می‌کشد.
        </p>
        <div className="relative mt-6 flex flex-wrap justify-center gap-3">
          <Link to="/cheques?new=1" className={cn(buttonVariants(), "h-12 rounded-full px-6 text-base")}>
            ثبت اولین چک
            <ArrowLeft aria-hidden="true" className="size-4" />
          </Link>
          <Link to="/calendar" className={cn(buttonVariants({ variant: "outline" }), "h-12 rounded-full px-6 text-base")}>
            دیدن تقویم
          </Link>
        </div>

        <form onSubmit={sendInquiry} className="relative mx-auto mt-8 grid w-full max-w-md gap-3 rounded-[1.5rem] border border-border/70 bg-background p-6 text-start">
          <label className="text-sm font-black" htmlFor="inquiry-name">نام شما</label>
          <input
            id="inquiry-name"
            name="name"
            required
            minLength={1}
            maxLength={120}
            autoComplete="name"
            className="h-11 rounded-xl border border-border bg-white px-4 text-sm outline-none ring-brand-400/40 focus:ring-2"
          />
          <label className="text-sm font-black" htmlFor="inquiry-message">پیام شما</label>
          <textarea
            id="inquiry-message"
            name="message"
            required
            minLength={1}
            maxLength={2000}
            rows={3}
            className="rounded-xl border border-border bg-white px-4 py-3 text-sm outline-none ring-brand-400/40 focus:ring-2"
          />
          <button type="submit" disabled={inquiryState === "sending"} className={cn(buttonVariants(), "h-11 rounded-full")}>
            {inquiryState === "sending" ? "در حال ارسال…" : "ارسال پیام"}
          </button>
          {inquiryState === "sent" ? (
            <p className="text-sm font-bold text-brand-700">پیامت رسید؛ به‌زودی پاس می‌دهیم.</p>
          ) : null}
          {inquiryState === "error" ? (
            <p className="text-sm font-bold text-state-error">ارسال ناموفق بود؛ دوباره تلاش کن.</p>
          ) : null}
        </form>
      </section>
    </div>
  );
}
