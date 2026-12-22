import { useState } from "react";
import { ArrowLeft, Check, CheckCircle2, ChevronDown, Minus, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion as Motion, useReducedMotion } from "framer-motion";
import { createEntity } from "@/api/joorchin";
import {
  MEMBERSHIP_FAQ,
  MEMBERSHIP_FEATURES,
  MEMBERSHIP_PLANS,
  MEMBERSHIP_TIER_DETAILS,
  isValidIranPhone,
  normalizeDigits,
  toPersianDigits,
} from "@/data/dotGym";
import DotPageShell from "@/components/dot/DotPageShell";
import {
  HairlineDraw,
  SlotRollValue,
  SpotlightCard,
} from "@/components/dot/motion/pageMotions";
import {
  DG_EASE_OUT,
  DG_EASE_SNAP,
  DG_SPRING_SNAPPY,
  DG_VIEWPORT,
  asymmetricDelay,
} from "@/components/dot/motion/motionTokens";

function formatToman(amount) {
  return toPersianDigits(new Intl.NumberFormat("en-US").format(amount)).replace(/,/g, "٬");
}

function ComparisonValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-neon-lime/15 text-neon-lime border border-neon-lime/35">
        <Check className="h-3.5 w-3.5" aria-label="دارد" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="h-4 w-4 text-dark-outline mx-auto" aria-label="ندارد" />;
  }
  return <span className="font-label text-[13px] font-bold text-dark-on-surface">{value}</span>;
}

export default function Membership() {
  const reduce = useReducedMotion();
  const configured = Boolean(import.meta.env.VITE_APP_ID);
  const [billingCycle, setBillingCycle] = useState("monthly"); // "monthly" | "quarterly"
  const [selectedPlanCode, setSelectedPlanCode] = useState("signature-dot");
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Live membership_order form
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const activePlan =
    MEMBERSHIP_PLANS.find((p) => p.code === selectedPlanCode) || MEMBERSHIP_PLANS[1];
  const computedPrice =
    billingCycle === "quarterly" ? activePlan.quarterlyPrice : activePlan.monthlyPrice;
  const savingsAmount =
    billingCycle === "quarterly"
      ? activePlan.monthlyPrice * 3 - activePlan.quarterlyPrice
      : 0;

  function choosePlan(code) {
    setSelectedPlanCode(code);
    setSuccess("");
    setError("");
    const el = document.getElementById("register-plan");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleOrderSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");

    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError("لطفاً نام و نام خانوادگی خود را وارد کنید.");
      return;
    }
    if (!isValidIranPhone(phone)) {
      setError("لطفاً شماره موبایل معتبر وارد کنید (مثلاً 09333305509).");
      return;
    }
    if (!configured) {
      setError("برای ثبت واقعی سفارش اشتراک، سایت باید در جورچین بارگذاری شده باشد.");
      return;
    }

    setPending(true);
    try {
      await createEntity("membership_order", {
        fullName: trimmedName,
        phone: normalizeDigits(phone).replace(/[\s\-()]/g, ""),
        planCode: activePlan.code,
        planTitle: activePlan.fullTitle,
        billingCycle,
        priceToman: computedPrice,
        status: "pending",
      });
      setSuccess(
        `سفارش «${activePlan.title}» ثبت شد. پذیرش باشگاه دات برای هماهنگی پرداخت و شروع عضویت با شما تماس می‌گیرد.`,
      );
      setFullName("");
      setPhone("");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "ثبت سفارش انجام نشد. لطفاً دوباره تلاش کنید.",
      );
    } finally {
      setPending(false);
    }
  }

  return (
    <DotPageShell
      title="تعرفه عضویت و ثبت‌نام | باشگاه بدنسازی دات"
      description="مقایسه پلن‌های عضویت ماهانه و سه‌ماهه و ثبت‌نام آنلاین در باشگاه بدنسازی دات."
    >
      {() => (
        <>
          {/* 1. UNIFIED DARK STUDIO MEMBERSHIP HERO */}
          <section className="relative overflow-hidden bg-dark-surface border-b border-dark-outline-variant pt-14 pb-12 md:pt-20 md:pb-16">
            <div
              className="absolute inset-0 dg-neon-grid opacity-25 pointer-events-none"
              aria-hidden="true"
            />
            <div className="relative z-10 max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <HairlineDraw className="w-8 h-0.5 dg-neon-line" duration={0.5} />
                    <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                      عضویت و تعرفه‌ها · ۱۴۰۵
                    </span>
                  </div>
                  <Motion.h1
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: DG_EASE_SNAP }}
                    className="font-display text-[36px] md:text-[54px] font-extrabold leading-[1.16] text-dark-on-surface text-balance"
                  >
                    شفافیت کامل در{" "}
                    <span className="text-dark-accent-text">انتخاب اشتراک.</span>
                  </Motion.h1>
                  <Motion.p
                    initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.44, delay: 0.12, ease: DG_EASE_OUT }}
                    className="mt-4 font-body text-[15px] md:text-[17px] leading-[1.85] text-dark-on-surface-variant max-w-[58ch]"
                  >
                    بدون هزینه پنهان و بدون قرارداد طولانی اجباری. پلن مناسب ریتم تمرینتان را انتخاب کنید و درخواست ثبت‌نام را همین‌جا ارسال نمایید.
                  </Motion.p>
                </div>

                {/* Billing Cycle Switch with gliding capsule */}
                <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
                  <div
                    role="group"
                    aria-label="دوره پرداخت اشتراک"
                    className="inline-flex items-center rounded-full border border-dark-outline-variant bg-dark-surface-container-low p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      aria-pressed={billingCycle === "monthly"}
                      className={`relative min-h-[42px] px-5 rounded-full font-label text-[13px] font-bold transition-colors cursor-pointer ${
                        billingCycle === "monthly"
                          ? "text-dark-on-surface"
                          : "text-dark-on-surface-variant hover:text-dark-on-surface"
                      }`}
                    >
                      {billingCycle === "monthly" ? (
                        <Motion.span
                          layoutId="membership-billing-pill"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-dark-surface-container-high border border-neon-amber/50"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative z-10">۱ ماهه</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("quarterly")}
                      aria-pressed={billingCycle === "quarterly"}
                      className={`relative inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full font-label text-[13px] font-bold transition-colors cursor-pointer ${
                        billingCycle === "quarterly"
                          ? "text-on-primary"
                          : "text-dark-on-surface-variant hover:text-dark-on-surface"
                      }`}
                    >
                      {billingCycle === "quarterly" ? (
                        <Motion.span
                          layoutId="membership-billing-pill"
                          transition={DG_SPRING_SNAPPY}
                          className="absolute inset-0 rounded-full bg-primary dg-neon-glow-btn"
                          aria-hidden="true"
                        />
                      ) : null}
                      <span className="relative z-10">۳ ماهه</span>
                      <span
                        className={`relative z-10 dg-badge-shimmer text-[11px] px-2 py-0.5 rounded-full ${
                          billingCycle === "quarterly"
                            ? "bg-on-primary/15 text-on-primary"
                            : "bg-neon-yellow/15 text-dark-accent-text"
                        }`}
                      >
                        ۱۵٪ تخفیف
                      </span>
                    </button>
                  </div>
                  <span className="font-body text-[12px] text-dark-on-surface-variant">
                    {billingCycle === "quarterly"
                      ? "مبالغ با تخفیف دوره سه‌ماهه نمایش داده شده‌اند"
                      : "امکان تبدیل به سه‌ماهه در هر زمان وجود دارد"}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 2. THREE-TIER DARK NEON CARDS — Depth cascade + pointer spotlight glare */}
          <section className="py-12 md:py-16 bg-dark-surface-container-low border-b border-dark-outline-variant overflow-hidden">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {MEMBERSHIP_PLANS.map((plan, idx) => {
                const details = MEMBERSHIP_TIER_DETAILS[plan.code];
                const isFeatured = plan.featured;
                const priceText =
                  billingCycle === "quarterly" ? plan.quarterlyFormatted : plan.monthlyFormatted;
                const isSelected = selectedPlanCode === plan.code;
                const entryInitial = reduce
                  ? { opacity: 0 }
                  : isFeatured
                    ? { opacity: 0, y: 46, scale: 0.94 }
                    : { opacity: 0, x: idx === 0 ? 36 : -36, y: 24 };
                const entryDelay = reduce ? 0 : isFeatured ? 0.06 : 0.22 + (idx === 2 ? 0.1 : 0);

                return (
                  <Motion.div
                    key={plan.code}
                    initial={entryInitial}
                    whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0, y: 0, scale: 1 }}
                    viewport={DG_VIEWPORT}
                    transition={{
                      duration: reduce ? 0.24 : 0.86,
                      delay: entryDelay,
                      ease: DG_EASE_SNAP,
                    }}
                    className="h-full"
                  >
                    <SpotlightCard
                      as="article"
                      className={`h-full dg-lift-card rounded-xl p-7 md:p-8 flex flex-col justify-between gap-8 transition-[border-color,background-color] duration-200 border bg-dark-surface ${
                        isFeatured
                          ? "border-neon-amber/70 dg-neon-frame dg-edge-trace"
                          : isSelected
                            ? "border-neon-yellow/80 dg-neon-frame"
                            : "border-dark-outline-variant hover:border-neon-amber/60"
                      }`}
                    >
                      <div className="relative z-10 flex flex-col gap-5">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`px-3 py-1 rounded-full font-label text-[11px] font-bold border ${
                              isFeatured
                                ? "dg-badge-shimmer bg-primary/15 text-dark-orange-text border-neon-amber/50"
                                : "bg-dark-surface-container text-dark-accent-text border-dark-outline-variant"
                            }`}
                          >
                            {details?.tag}
                          </span>
                          <span
                            dir="ltr"
                            className="font-latin text-[11px] font-bold tracking-[0.12em] uppercase text-dark-on-surface-variant"
                          >
                            {plan.code}
                          </span>
                        </div>

                        <div>
                          <h2 className="font-headline text-[22px] font-bold leading-[1.35] text-dark-on-surface">
                            {plan.title}
                          </h2>
                          <p className="mt-2 font-body text-[14px] leading-[1.7] text-dark-on-surface-variant">
                            {plan.subtitle}
                          </p>
                        </div>

                        <div className="pt-5 border-t border-dark-outline-variant">
                          <div className="flex items-baseline gap-2">
                            <span
                              dir="ltr"
                              className={`font-stat text-[34px] md:text-[38px] font-extrabold leading-none tabular-nums ${
                                isFeatured ? "text-dark-accent-text" : "text-dark-on-surface"
                              }`}
                            >
                              <SlotRollValue
                                value={priceText}
                                direction={billingCycle === "quarterly" ? -1 : 1}
                              />
                            </span>
                            <span className="font-label text-[13px] font-semibold text-dark-on-surface-variant">
                              تومان / {billingCycle === "quarterly" ? "۳ ماه" : "ماه"}
                            </span>
                          </div>
                        </div>

                        <ul className="flex flex-col gap-3 pt-1">
                          {details?.perks.map((perk) => (
                            <li key={perk} className="flex items-start gap-2.5">
                              <Check
                                className={`h-4 w-4 shrink-0 mt-1 ${
                                  isFeatured ? "text-neon-lime" : "text-dark-accent-text"
                                }`}
                                aria-hidden="true"
                              />
                              <span className="font-body text-[14px] leading-[1.6] text-dark-on-surface-variant">
                                {perk}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => choosePlan(plan.code)}
                        className={`relative z-10 dg-sheen-btn w-full min-h-[48px] px-5 rounded-md font-label text-[14px] font-bold transition-[opacity,transform,border-color] active:scale-[0.97] cursor-pointer ${
                          isFeatured || isSelected
                            ? "bg-primary text-on-primary dg-neon-glow-btn hover:opacity-90"
                            : "bg-dark-surface-container text-dark-on-surface border border-dark-outline-variant hover:border-neon-amber"
                        }`}
                      >
                        {isSelected ? "انتخاب‌شده — تکمیل فرم ↓" : "انتخاب این پلن"}
                      </button>
                    </SpotlightCard>
                  </Motion.div>
                );
              })}
            </div>
          </section>

          {/* 3. ONLINE MEMBERSHIP ORDER FORM (wired to membership_order model) */}
          <section
            id="register-plan"
            className="py-14 md:py-20 bg-dark-surface border-b border-dark-outline-variant scroll-mt-[68px]"
          >
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Summary Slip */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                  <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                    ثبت سفارش آنلاین
                  </span>
                </div>
                <h2 className="font-headline text-[28px] md:text-[36px] font-bold leading-[1.25] text-dark-on-surface">
                  پیش‌فاکتور عضویت <span className="text-dark-accent-text">شما.</span>
                </h2>
                <p className="font-body text-[15px] leading-[1.8] text-dark-on-surface-variant">
                  هیچ مبلغی همین لحظه کسر نمی‌شود. پس از ثبت درخواست، پذیرش باشگاه دات برای تأیید ساعت شروع و ارسال لینک پرداخت با شما تماس می‌گیرد.
                </p>

                <div className="dg-edge-trace rounded-xl bg-dark-surface-container-low border border-neon-amber/40 dg-neon-frame p-6 flex flex-col gap-4">
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-dark-outline-variant">
                    <span className="font-label text-[13px] font-semibold text-dark-on-surface-variant">
                      پلن انتخاب‌شده
                    </span>
                    <span className="font-headline text-[16px] font-bold text-dark-on-surface text-left">
                      <SlotRollValue value={activePlan.title} />
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-dark-outline-variant">
                    <span className="font-label text-[13px] font-semibold text-dark-on-surface-variant">
                      دوره پرداخت
                    </span>
                    <span className="font-label text-[14px] font-bold text-dark-on-surface">
                      <SlotRollValue
                        value={billingCycle === "quarterly" ? "۳ ماهه (۱۵٪ تخفیف)" : "۱ ماهه"}
                      />
                    </span>
                  </div>
                  <AnimatePresence initial={false}>
                    {savingsAmount > 0 ? (
                      <Motion.div
                        initial={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={reduce ? { opacity: 0 } : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.22, ease: DG_EASE_OUT }}
                        className="flex items-baseline justify-between gap-2 pb-4 border-b border-dark-outline-variant"
                      >
                        <span className="font-label text-[13px] font-semibold text-dark-on-surface-variant">
                          میزان صرفه‌جویی شما
                        </span>
                        <span className="font-stat text-[14px] font-bold text-neon-lime tabular-nums">
                          <SlotRollValue value={formatToman(savingsAmount)} direction={-1} /> تومان
                        </span>
                      </Motion.div>
                    ) : null}
                  </AnimatePresence>
                  <div className="flex items-baseline justify-between gap-2 pt-1">
                    <span className="font-headline text-[15px] font-bold text-dark-on-surface">
                      مبلغ قابل پرداخت
                    </span>
                    <span className="font-stat text-[26px] font-extrabold text-dark-accent-text tabular-nums">
                      <SlotRollValue
                        value={formatToman(computedPrice)}
                        direction={billingCycle === "quarterly" ? -1 : 1}
                      />{" "}
                      <span className="font-label text-[13px] font-semibold text-dark-on-surface-variant">
                        تومان
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-[13px] font-body text-dark-on-surface-variant">
                  <ShieldCheck className="h-4 w-4 text-dark-orange-text shrink-0" aria-hidden="true" />
                  <span>امکان تغییر پلن تا پیش از اولین جلسه بدون هیچ جریمه‌ای فراهم است.</span>
                </div>
              </div>

              {/* Registration Form */}
              <div className="lg:col-span-7 bg-dark-surface-container-low border border-dark-outline-variant rounded-xl p-6 md:p-10">
                <form onSubmit={handleOrderSubmit} className="flex flex-col gap-5" noValidate>
                  <div>
                    <label
                      htmlFor="order-plan"
                      className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                    >
                      انتخاب پلن
                    </label>
                    <select
                      id="order-plan"
                      value={selectedPlanCode}
                      onChange={(e) => setSelectedPlanCode(e.target.value)}
                      className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px] font-medium cursor-pointer"
                    >
                      {MEMBERSHIP_PLANS.map((p) => (
                        <option key={p.code} value={p.code}>
                          {p.fullTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="order-name"
                        className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                      >
                        نام و نام خانوادگی
                      </label>
                      <input
                        id="order-name"
                        type="text"
                        required
                        maxLength={120}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="مثلاً سارا احمدی"
                        className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block font-label text-[13px] font-semibold text-dark-on-surface-variant mb-1.5"
                      >
                        شماره موبایل
                      </label>
                      <input
                        id="order-phone"
                        type="tel"
                        dir="ltr"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="09333305509"
                        className="dg-dark-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!configured || pending}
                    className="mt-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-6 bg-primary text-on-primary rounded-md font-label text-[15px] font-bold dg-neon-glow-btn hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] cursor-pointer"
                  >
                    <span>
                      {pending
                        ? "در حال ثبت سفارش..."
                        : `ثبت درخواست «${activePlan.title}»`}
                    </span>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  </button>

                  {success ? (
                    <p
                      className="font-body text-[14px] text-dark-accent-text bg-dark-surface border border-neon-lime/35 rounded-md p-3.5 flex items-start gap-2"
                      role="status"
                    >
                      <CheckCircle2 className="h-5 w-5 text-neon-lime shrink-0 mt-0.5" />
                      <span>{success}</span>
                    </p>
                  ) : error ? (
                    <p className="font-body text-[13px] text-error font-medium" role="alert">
                      {error}
                    </p>
                  ) : !configured ? (
                    <p className="font-body text-[12px] text-dark-on-surface-variant" role="status">
                      در پیش‌نمایش محلی ارسال فرم غیرفعال است؛ پس از ورود سایت در جورچین فعال می‌شود.
                    </p>
                  ) : null}
                </form>
              </div>
            </div>
          </section>

          {/* 4. FEATURE COMPARISON LEDGER */}
          <section className="py-14 md:py-20 bg-dark-surface-container-low border-b border-dark-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex items-center gap-3 mb-3">
                <span className="inline-block w-6 h-0.5 dg-neon-line" aria-hidden="true" />
                <span className="font-label text-[12px] font-semibold text-dark-accent-text">
                  جزئیات پلن‌ها
                </span>
              </div>
              <h2 className="font-headline text-[26px] md:text-[34px] font-bold text-dark-on-surface mb-8">
                مقایسه کامل <span className="text-dark-accent-text">امکانات.</span>
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse">
                  <thead>
                    <tr className="border-b border-dark-outline text-right">
                      <th className="py-4 pl-4 font-headline text-[14px] font-bold text-dark-on-surface-variant">
                        امکانات و خدمات
                      </th>
                      <th className="py-4 px-3 font-headline text-[14px] font-bold text-dark-on-surface text-center">
                        عضویت آزاد
                      </th>
                      <th className="py-4 px-3 font-headline text-[14px] font-bold text-dark-accent-text text-center">
                        گروهی (۱۲ جلسه)
                      </th>
                      <th className="py-4 px-3 font-headline text-[14px] font-bold text-dark-orange-text text-center">
                        مربیگری خصوصی
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-dark-outline-variant">
                    {MEMBERSHIP_FEATURES.map((row, idx) => (
                      <Motion.tr
                        key={row.label}
                        initial={reduce ? { opacity: 0 } : { opacity: 0, x: 26 }}
                        whileInView={reduce ? { opacity: 1 } : { opacity: 1, x: 0 }}
                        viewport={DG_VIEWPORT}
                        transition={{
                          duration: reduce ? 0.18 : 0.62,
                          delay: reduce ? 0 : asymmetricDelay(idx, 0.09),
                          ease: DG_EASE_SNAP,
                        }}
                        className="hover:bg-dark-surface/65 transition-colors"
                      >
                        <td className="py-4 pl-4 font-body text-[14px] text-dark-on-surface">
                          {row.label}
                        </td>
                        <td className="py-4 px-3 text-center">
                          <ComparisonValue value={row.open} />
                        </td>
                        <td className="py-4 px-3 text-center bg-dark-surface/40">
                          <ComparisonValue value={row.signature} />
                        </td>
                        <td className="py-4 px-3 text-center">
                          <ComparisonValue value={row.vip} />
                        </td>
                      </Motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 5. QUIET ACCORDION FAQ */}
          <section className="py-14 md:py-20 bg-dark-surface">
            <div className="max-w-[900px] mx-auto px-4 md:px-10">
              <div className="text-center mb-10">
                <span className="font-label text-[12px] font-semibold text-dark-orange-text">
                  پاسخ به پرسش‌های پرتکرار
                </span>
                <h2 className="mt-2 font-headline text-[26px] md:text-[34px] font-bold text-dark-on-surface">
                  قبل از ثبت‌نام، <span className="text-dark-accent-text">این‌ها را بدانید.</span>
                </h2>
              </div>

              <div className="border-t border-dark-outline-variant divide-y divide-dark-outline-variant">
                {MEMBERSHIP_FAQ.map((item, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={item.q}>
                      <button
                        type="button"
                        onClick={() => setOpenFaqIndex(isOpen ? -1 : idx)}
                        aria-expanded={isOpen}
                        className="w-full py-5 flex items-center justify-between gap-4 text-right cursor-pointer"
                      >
                        <span className="font-headline text-[16px] md:text-[18px] font-bold text-dark-on-surface">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-dark-accent-text shrink-0 transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen ? (
                          <Motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.2 }}
                            className="overflow-hidden"
                          >
                            <p className="pb-5 font-body text-[14px] md:text-[15px] leading-[1.85] text-dark-on-surface-variant">
                              {item.a}
                            </p>
                          </Motion.div>
                        ) : null}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </div>
          </section>
        </>
      )}
    </DotPageShell>
  );
}
