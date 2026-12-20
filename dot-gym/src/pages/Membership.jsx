import { useState } from "react";
import { ArrowLeft, Check, CheckCircle2, ChevronDown, Minus, ShieldCheck } from "lucide-react";
import { AnimatePresence, motion as Motion } from "framer-motion";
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

function formatToman(amount) {
  return toPersianDigits(new Intl.NumberFormat("en-US").format(amount)).replace(/,/g, "٬");
}

function ComparisonValue({ value }) {
  if (value === true) {
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-primary/15 text-light-accent-text">
        <Check className="h-3.5 w-3.5" aria-label="دارد" />
      </span>
    );
  }
  if (value === false) {
    return <Minus className="h-4 w-4 text-light-outline mx-auto" aria-label="ندارد" />;
  }
  return <span className="font-label text-[13px] font-bold text-light-on-surface">{value}</span>;
}

export default function Membership() {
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
    <DotPageShell shellClassName="bg-light-surface text-light-on-surface">
      {() => (
        <>
          {/* 1. WARM-IVORY DAYLIGHT PROSPECTUS HERO */}
          <section className="bg-light-surface border-b border-light-outline-variant pt-14 pb-12 md:pt-20 md:pb-16">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="inline-block w-8 h-0.5 bg-primary" aria-hidden="true" />
                    <span className="font-label text-[12px] font-bold text-light-accent-text">
                      دفترچه عضویت و تعرفه‌ها · ۱۴۰۵
                    </span>
                  </div>
                  <h1 className="font-display text-[36px] md:text-[54px] font-extrabold leading-[1.16] text-light-on-surface text-balance">
                    شفافیت کامل در{" "}
                    <span className="text-light-accent-text">انتخاب اشتراک.</span>
                  </h1>
                  <p className="mt-4 font-body text-[15px] md:text-[17px] leading-[1.85] text-light-on-surface-variant max-w-[58ch]">
                    بدون هزینه پنهان و بدون قرارداد طولانی اجباری. پلن مناسب ریتم تمرینتان را انتخاب کنید و درخواست ثبت‌نام را همین‌جا ارسال نمایید.
                  </p>
                </div>

                {/* Billing Cycle Switch */}
                <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
                  <div
                    role="group"
                    aria-label="دوره پرداخت اشتراک"
                    className="inline-flex items-center rounded-full border border-light-outline-variant bg-light-surface-container-low p-1"
                  >
                    <button
                      type="button"
                      onClick={() => setBillingCycle("monthly")}
                      aria-pressed={billingCycle === "monthly"}
                      className={`min-h-[42px] px-5 rounded-full font-label text-[13px] font-bold transition-colors cursor-pointer ${
                        billingCycle === "monthly"
                          ? "bg-light-secondary text-light-on-secondary"
                          : "text-light-on-surface-variant hover:text-light-on-surface"
                      }`}
                    >
                      ۱ ماهه
                    </button>
                    <button
                      type="button"
                      onClick={() => setBillingCycle("quarterly")}
                      aria-pressed={billingCycle === "quarterly"}
                      className={`inline-flex items-center gap-2 min-h-[42px] px-5 rounded-full font-label text-[13px] font-bold transition-colors cursor-pointer ${
                        billingCycle === "quarterly"
                          ? "bg-primary text-on-primary"
                          : "text-light-on-surface-variant hover:text-light-on-surface"
                      }`}
                    >
                      <span>۳ ماهه</span>
                      <span
                        className={`text-[11px] px-2 py-0.5 rounded-full ${
                          billingCycle === "quarterly"
                            ? "bg-on-primary/15 text-on-primary"
                            : "bg-primary/15 text-light-accent-text"
                        }`}
                      >
                        ۱۵٪ تخفیف
                      </span>
                    </button>
                  </div>
                  <span className="font-body text-[12px] text-light-on-surface-variant">
                    {billingCycle === "quarterly"
                      ? "مبالغ با تخفیف دوره سه‌ماهه نمایش داده شده‌اند"
                      : "امکان تبدیل به سه‌ماهه در هر زمان وجود دارد"}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* 2. ASYMMETRIC THREE-TIER ARCHITECTURAL CARDS */}
          <section className="py-12 md:py-16 bg-light-surface border-b border-light-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              {MEMBERSHIP_PLANS.map((plan) => {
                const details = MEMBERSHIP_TIER_DETAILS[plan.code];
                const isFeatured = plan.featured;
                const priceText =
                  billingCycle === "quarterly" ? plan.quarterlyFormatted : plan.monthlyFormatted;
                const isSelected = selectedPlanCode === plan.code;

                return (
                  <article
                    key={plan.code}
                    className={`rounded-xl p-7 md:p-8 flex flex-col justify-between gap-8 transition-all border ${
                      isFeatured
                        ? "bg-dark-surface text-dark-on-surface border-neon-amber/70 shadow-[0_18px_48px_-20px_rgba(24,20,16,0.45)]"
                        : isSelected
                          ? "bg-light-surface-container-low text-light-on-surface border-primary border-2"
                          : "bg-light-surface-container-low text-light-on-surface border-light-outline-variant"
                    }`}
                  >
                    <div className="flex flex-col gap-5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`px-3 py-1 rounded-full font-label text-[11px] font-bold border ${
                            isFeatured
                              ? "bg-primary/15 text-dark-accent-text border-neon-amber/50"
                              : "bg-light-surface text-light-accent-text border-light-outline-variant"
                          }`}
                        >
                          {details?.tag}
                        </span>
                        <span
                          dir="ltr"
                          className={`font-latin text-[11px] font-bold tracking-[0.12em] uppercase ${
                            isFeatured ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
                          }`}
                        >
                          {plan.code}
                        </span>
                      </div>

                      <div>
                        <h2 className="font-headline text-[22px] font-bold leading-[1.35]">
                          {plan.title}
                        </h2>
                        <p
                          className={`mt-2 font-body text-[14px] leading-[1.7] ${
                            isFeatured ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
                          }`}
                        >
                          {plan.subtitle}
                        </p>
                      </div>

                      <div
                        className={`pt-5 border-t ${
                          isFeatured ? "border-dark-outline-variant" : "border-light-outline-variant"
                        }`}
                      >
                        <div className="flex items-baseline gap-2">
                          <span
                            dir="ltr"
                            className={`font-stat text-[34px] md:text-[38px] font-extrabold leading-none tabular-nums ${
                              isFeatured ? "text-dark-accent-text" : "text-light-on-surface"
                            }`}
                          >
                            {priceText}
                          </span>
                          <span
                            className={`font-label text-[13px] font-semibold ${
                              isFeatured ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
                            }`}
                          >
                            تومان / {billingCycle === "quarterly" ? "۳ ماه" : "ماه"}
                          </span>
                        </div>
                      </div>

                      <ul className="flex flex-col gap-3 pt-1">
                        {details?.perks.map((perk) => (
                          <li key={perk} className="flex items-start gap-2.5">
                            <Check
                              className={`h-4 w-4 shrink-0 mt-1 ${
                                isFeatured ? "text-neon-lime" : "text-light-accent-text"
                              }`}
                              aria-hidden="true"
                            />
                            <span
                              className={`font-body text-[14px] leading-[1.6] ${
                                isFeatured ? "text-dark-on-surface-variant" : "text-light-on-surface-variant"
                              }`}
                            >
                              {perk}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      type="button"
                      onClick={() => choosePlan(plan.code)}
                      className={`w-full min-h-[48px] px-5 rounded-md font-label text-[14px] font-bold transition-[opacity,transform] active:scale-[0.985] cursor-pointer ${
                        isFeatured
                          ? "bg-primary text-on-primary dg-neon-glow-btn hover:opacity-90"
                          : isSelected
                            ? "bg-primary text-on-primary hover:opacity-90"
                            : "bg-light-secondary text-light-on-secondary hover:opacity-90"
                      }`}
                    >
                      {isSelected ? "انتخاب‌شده — تکمیل فرم ↓" : "انتخاب این پلن"}
                    </button>
                  </article>
                );
              })}
            </div>
          </section>

          {/* 3. ONLINE MEMBERSHIP ORDER FORM (wired to membership_order model) */}
          <section
            id="register-plan"
            className="py-14 md:py-20 bg-light-surface-container-low border-b border-light-outline-variant scroll-mt-[68px]"
          >
            <div className="max-w-[1216px] mx-auto px-4 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
              {/* Summary Slip */}
              <div className="lg:col-span-5 flex flex-col gap-5">
                <div className="flex items-center gap-3">
                  <span className="inline-block w-6 h-0.5 bg-primary" aria-hidden="true" />
                  <span className="font-label text-[12px] font-bold text-light-accent-text">
                    ثبت سفارش آنلاین
                  </span>
                </div>
                <h2 className="font-headline text-[28px] md:text-[36px] font-bold leading-[1.25] text-light-on-surface">
                  پیش‌فاکتور عضویت <span className="text-light-accent-text">شما.</span>
                </h2>
                <p className="font-body text-[15px] leading-[1.8] text-light-on-surface-variant">
                  هیچ مبلغی همین لحظه کسر نمی‌شود. پس از ثبت درخواست، پذیرش باشگاه دات برای تأیید ساعت شروع و ارسال لینک پرداخت با شما تماس می‌گیرد.
                </p>

                <div className="rounded-xl bg-light-surface border border-light-outline-variant p-6 flex flex-col gap-4">
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-light-outline-variant">
                    <span className="font-label text-[13px] font-semibold text-light-on-surface-variant">
                      پلن انتخاب‌شده
                    </span>
                    <span className="font-headline text-[16px] font-bold text-light-on-surface text-left">
                      {activePlan.title}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-light-outline-variant">
                    <span className="font-label text-[13px] font-semibold text-light-on-surface-variant">
                      دوره پرداخت
                    </span>
                    <span className="font-label text-[14px] font-bold text-light-on-surface">
                      {billingCycle === "quarterly" ? "۳ ماهه (۱۵٪ تخفیف)" : "۱ ماهه"}
                    </span>
                  </div>
                  {savingsAmount > 0 ? (
                    <div className="flex items-baseline justify-between gap-2 pb-4 border-b border-light-outline-variant">
                      <span className="font-label text-[13px] font-semibold text-light-on-surface-variant">
                        میزان صرفه‌جویی شما
                      </span>
                      <span className="font-stat text-[14px] font-bold text-light-accent-text tabular-nums">
                        {formatToman(savingsAmount)} تومان
                      </span>
                    </div>
                  ) : null}
                  <div className="flex items-baseline justify-between gap-2 pt-1">
                    <span className="font-headline text-[15px] font-bold text-light-on-surface">
                      مبلغ قابل پرداخت
                    </span>
                    <span className="font-stat text-[26px] font-extrabold text-light-on-surface tabular-nums">
                      {formatToman(computedPrice)}{" "}
                      <span className="font-label text-[13px] font-semibold text-light-on-surface-variant">
                        تومان
                      </span>
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2.5 text-[13px] font-body text-light-on-surface-variant">
                  <ShieldCheck className="h-4 w-4 text-light-accent-text shrink-0" aria-hidden="true" />
                  <span>امکان تغییر پلن تا پیش از اولین جلسه بدون هیچ جریمه‌ای فراهم است.</span>
                </div>
              </div>

              {/* Registration Form */}
              <div className="lg:col-span-7 bg-light-surface border border-light-outline-variant rounded-xl p-6 md:p-10">
                <form onSubmit={handleOrderSubmit} className="flex flex-col gap-5" noValidate>
                  <div>
                    <label
                      htmlFor="order-plan"
                      className="block font-label text-[13px] font-bold text-light-on-surface mb-1.5"
                    >
                      انتخاب پلن
                    </label>
                    <select
                      id="order-plan"
                      value={selectedPlanCode}
                      onChange={(e) => setSelectedPlanCode(e.target.value)}
                      className="dg-light-input w-full min-h-[48px] px-4 rounded-md text-[14px] font-medium cursor-pointer"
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
                        className="block font-label text-[13px] font-bold text-light-on-surface mb-1.5"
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
                        className="dg-light-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="order-phone"
                        className="block font-label text-[13px] font-bold text-light-on-surface mb-1.5"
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
                        className="dg-light-input w-full min-h-[48px] px-4 rounded-md text-[14px]"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={!configured || pending}
                    className="mt-1 inline-flex items-center justify-center gap-2 min-h-[52px] px-6 bg-primary text-on-primary rounded-md font-label text-[15px] font-bold hover:opacity-90 active:scale-[0.985] disabled:opacity-55 disabled:cursor-not-allowed transition-[opacity,transform] cursor-pointer"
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
                      className="font-body text-[14px] text-light-on-surface bg-light-surface-container border border-light-outline-variant rounded-md p-3.5 flex items-start gap-2"
                      role="status"
                    >
                      <CheckCircle2 className="h-5 w-5 text-light-accent-text shrink-0 mt-0.5" />
                      <span>{success}</span>
                    </p>
                  ) : error ? (
                    <p className="font-body text-[13px] text-[#B3261E] font-medium" role="alert">
                      {error}
                    </p>
                  ) : !configured ? (
                    <p className="font-body text-[12px] text-light-on-surface-variant" role="status">
                      در پیش‌نمایش محلی ارسال فرم غیرفعال است؛ پس از ورود سایت در جورچین فعال می‌شود.
                    </p>
                  ) : null}
                </form>
              </div>
            </div>
          </section>

          {/* 4. FEATURE COMPARISON LEDGER */}
          <section className="py-14 md:py-20 bg-light-surface border-b border-light-outline-variant">
            <div className="max-w-[1216px] mx-auto px-4 md:px-10">
              <h2 className="font-headline text-[26px] md:text-[34px] font-bold text-light-on-surface mb-8">
                مقایسه کامل امکانات پلن‌ها
              </h2>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px] border-collapse">
                  <thead>
                    <tr className="border-b-2 border-light-on-surface text-right">
                      <th className="py-4 pl-4 font-headline text-[14px] font-bold text-light-on-surface">
                        امکانات و خدمات
                      </th>
                      <th className="py-4 px-3 font-headline text-[14px] font-bold text-light-on-surface text-center">
                        عضویت آزاد
                      </th>
                      <th className="py-4 px-3 font-headline text-[14px] font-bold text-light-accent-text text-center">
                        گروهی (۱۲ جلسه)
                      </th>
                      <th className="py-4 px-3 font-headline text-[14px] font-bold text-light-on-surface text-center">
                        مربیگری خصوصی
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-light-outline-variant">
                    {MEMBERSHIP_FEATURES.map((row) => (
                      <tr key={row.label} className="hover:bg-light-surface-container-low/60 transition-colors">
                        <td className="py-4 pl-4 font-body text-[14px] text-light-on-surface">
                          {row.label}
                        </td>
                        <td className="py-4 px-3 text-center">
                          <ComparisonValue value={row.open} />
                        </td>
                        <td className="py-4 px-3 text-center bg-light-surface-container-low/50">
                          <ComparisonValue value={row.signature} />
                        </td>
                        <td className="py-4 px-3 text-center">
                          <ComparisonValue value={row.vip} />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 5. QUIET ACCORDION FAQ */}
          <section className="py-14 md:py-20 bg-light-surface-container-low">
            <div className="max-w-[900px] mx-auto px-4 md:px-10">
              <div className="text-center mb-10">
                <span className="font-label text-[12px] font-bold text-light-accent-text">
                  پاسخ به پرسش‌های پرتکرار
                </span>
                <h2 className="mt-2 font-headline text-[26px] md:text-[34px] font-bold text-light-on-surface">
                  قبل از ثبت‌نام، این‌ها را بدانید.
                </h2>
              </div>

              <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant">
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
                        <span className="font-headline text-[16px] md:text-[18px] font-bold text-light-on-surface">
                          {item.q}
                        </span>
                        <ChevronDown
                          className={`h-5 w-5 text-light-accent-text shrink-0 transition-transform duration-200 ${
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
                            <p className="pb-5 font-body text-[14px] md:text-[15px] leading-[1.85] text-light-on-surface-variant">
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
