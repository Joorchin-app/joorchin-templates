/**
 * داشبورد چکوارا — خوش‌آمد با ماسکات، ماندهٔ خالص، موقعیت مالی کلی (درآمدها،
 * هزینه‌ها و چک‌های در جریان)، آمار چک‌ها، سررسیدهای ۳۰ روز آینده، نمودار جریان
 * نقدی و نزدیک‌ترین چک‌ها.
 */

import { lazy, Suspense, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  AlertTriangle,
  ArrowDownLeft,
  ArrowLeft,
  ArrowUpRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Minus,
  Plus,
  ReceiptText,
  Star,
  TrendingDown,
  TrendingUp,
  XCircle,
} from "lucide-react";
import { Mascot } from "@/components/brand/Mascot.jsx";
import { AnimatedNumber } from "@/components/motion/AnimatedNumber.jsx";
import { Reveal, RevealItem } from "@/components/motion/Reveal.jsx";
import { EASE_OUT } from "@/components/motion/presets.js";
import { Button, buttonVariants } from "@/components/ui/button";
import { ChequeActionsMenu } from "@/components/cheques/ChequeActionsMenu.jsx";
import { ChequeDialog } from "@/components/cheques/ChequeDialog.jsx";
import {
  AmountText,
  DemoNotice,
  DirectionIcon,
  DueChip,
  EmptyState,
  SectionHeader,
  SkeletonBlock,
  StatCard,
} from "@/components/cheques/bits.jsx";
import { BRAND } from "@/lib/brand";
import { groupPendingByDue, isLocalMode, summarize } from "@/lib/cheques";
import { useCheques } from "@/lib/cheque-hooks";
import { formatCompact } from "@/lib/format";
import { faNum, faInt } from "@/lib/fa-num";
import { formatJalali, JALALI_MONTHS, persianWeekday, todayKey, toJalali, WEEKDAYS_LONG } from "@/lib/jalali";
import { formatSignedAmount, netVerdict, overallNet } from "@/lib/transactions";
import { useTransactions } from "@/lib/transaction-hooks";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

// recharts is heavy — load the chart separately so the dashboard paints first.
const CashflowChart = lazy(() => import("@/components/cheques/CashflowChart.jsx"));

function greeting(date = new Date()) {
  const h = date.getHours();
  if (h < 5) return "شب بخیر";
  if (h < 12) return "صبح بخیر";
  if (h < 15) return "ظهر بخیر";
  if (h < 19) return "عصر بخیر";
  return "شب بخیر";
}

function heroMessage(stats) {
  if (stats.overdue.count) {
    return `${faNum(stats.overdue.count)} چک از سررسیدش گذشته؛ اول سراغ آن برویم تا خوش‌حسابی‌ات حفظ شود.`;
  }
  if (stats.week.count) {
    return `این هفته ${faNum(stats.week.count)} چک به ارزش ${formatCompact(stats.week.sum)} سررسید دارد. همه‌چیز زیر نظر است.`;
  }
  return "این هفته هیچ سررسیدی نداری؛ خیالت راحت. هر وقت چک تازه‌ای رسید، اینجا ثبتش کن.";
}

function DashboardSkeleton() {
  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-[1.45fr_1fr]">
        <SkeletonBlock className="h-72 rounded-[2rem]" />
        <SkeletonBlock className="h-72 rounded-[2rem]" />
      </div>
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <SkeletonBlock key={i} className="h-40" />
        ))}
      </div>
      <SkeletonBlock className="h-44 w-full" />
    </div>
  );
}

export default function Home() {
  usePageTitle("داشبورد");
  const { data, isPending } = useCheques();
  const cheques = useMemo(() => data ?? [], [data]);
  const stats = useMemo(() => summarize(cheques), [cheques]);
  const dueDays = useMemo(() => groupPendingByDue(cheques, { days: 30 }), [cheques]);
  const [dialog, setDialog] = useState({ open: false, initial: null });

  const today = todayKey();
  const now = new Date();
  const jalaliToday = toJalali(now);

  // موقعیت مالی کلی: ماه جاری (درآمد و هزینه) + چک‌های در جریان
  const { data: txData } = useTransactions();
  const transactions = useMemo(() => txData ?? [], [txData]);
  const finance = useMemo(() => overallNet(transactions, stats, today), [transactions, stats, today]);
  const financeVerdict = netVerdict(finance.net);
  const financePositive = finance.net > 0;
  const financeNegative = finance.net < 0;
  const financeMonthly = finance.monthly;

  const upcoming = useMemo(() => {
    const pending = cheques
      .filter((c) => c.status === "pending" && c.dueDate)
      .sort((a, b) => (a.dueDate < b.dueDate ? -1 : a.dueDate > b.dueDate ? 1 : 0));
    return pending.slice(0, 5);
  }, [cheques]);

  const openNew = () => setDialog({ open: true, initial: null });
  const openEdit = (cheque) => setDialog({ open: true, initial: cheque });

  const flowTotal = stats.inPending.sum + stats.outPending.sum;
  const inShare = flowTotal ? Math.round((stats.inPending.sum / flowTotal) * 100) : 50;

  return (
    <div className="space-y-6">
      {isLocalMode() && !isPending ? <DemoNotice /> : null}

      {isPending ? (
        <DashboardSkeleton />
      ) : (
        <>
          {/* ───────────── قهرمان ───────────── */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.45fr_1fr] [&>*]:min-w-0">
            {/* خوش‌آمد با ماسکات */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: EASE_OUT }}
              className="relative overflow-hidden rounded-[2rem] border border-border/70 bg-white shadow-sm"
            >
              <div aria-hidden="true" className="cv-dots absolute -start-10 -top-10 h-56 w-72 opacity-60 [mask-image:radial-gradient(closest-side,#000,transparent)]" />
              <div aria-hidden="true" className="absolute -bottom-24 end-0 size-80 rounded-full bg-brand-100/70 blur-3xl" />
              <Star
                aria-hidden="true"
                className="cv-spin-slow absolute end-[42%] top-6 hidden size-5 fill-star text-star sm:block"
              />

              <div className="relative z-10 p-6 sm:max-w-[60%] sm:p-8">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-[11px] font-bold text-white">
                  <Star aria-hidden="true" className="size-3 fill-star text-star" />
                  {BRAND.tagline}
                </span>
                <p className="mt-4 text-sm font-semibold text-muted-foreground tabular-nums">
                  {WEEKDAYS_LONG[persianWeekday(now)]} {faNum(jalaliToday.jd)} {JALALI_MONTHS[jalaliToday.jm - 1]}{" "}
                  {faInt(jalaliToday.jy)}
                </p>
                <h1 className="mt-1 text-3xl font-black leading-tight tracking-tight sm:text-4xl">
                  {greeting(now)}، <span className="text-brand-600">رفیق!</span>
                </h1>
                <p className="mt-3 max-w-md text-[15px] leading-8 text-neutral-600">{heroMessage(stats)}</p>
                <div className="mt-6 flex flex-wrap items-center gap-2">
                  <Button onClick={openNew} className="h-11 rounded-full px-5">
                    <Plus aria-hidden="true" className="size-4" />
                    ثبت چک جدید
                  </Button>
                  <Link
                    to="/calendar"
                    className={cn(buttonVariants({ variant: "outline" }), "h-11 rounded-full px-5")}
                  >
                    <CalendarDays aria-hidden="true" className="size-4" />
                    تقویم سررسید
                  </Link>
                </div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 40, rotate: 3 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 120, damping: 16 }}
                className="relative z-0 mx-auto -mt-2 w-64 sm:absolute sm:bottom-0 sm:end-2 sm:mt-0 sm:w-[44%] sm:max-w-[360px]"
              >
                <Mascot priority alt="ماسکات چکوارا با یک برگ چک و علامت لایک" />
              </motion.div>
            </motion.div>

            {/* ماندهٔ خالص */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.08, ease: EASE_OUT }}
              className="cv-navy-card relative flex flex-col overflow-hidden rounded-[2rem] p-6 text-white shadow-lg sm:p-7"
            >
              <div aria-hidden="true" className="cv-dots-light absolute inset-0 opacity-60" />
              <Star aria-hidden="true" className="absolute -end-6 -top-6 size-28 rotate-12 fill-white/[0.04] text-white/[0.06]" />
              <div className="relative flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white/75">ماندهٔ خالص چک‌های در جریان</p>
                <span className="rounded-full bg-white/10 px-2.5 py-1 text-[11px] font-bold text-white/80 tabular-nums">
                  {faNum(stats.inPending.count + stats.outPending.count)} چک
                </span>
              </div>
              <p
                className={cn(
                  "relative mt-3 text-4xl font-black tracking-tight tabular-nums sm:text-[2.6rem]",
                  stats.net < 0 ? "text-[#ffb4ae]" : "text-white",
                )}
              >
                <AnimatedNumber value={stats.net} format={formatCompact} duration={1.4} />
              </p>
              <p className="relative mt-1 text-xs text-white/60">
                {stats.net >= 0 ? "دریافتی‌ها از پرداختی‌ها بیشتر است." : "پرداختی‌های در جریان از دریافتی‌ها بیشتر است."}
              </p>

              {/* نوار نسبت */}
              <div className="relative mt-6">
                <div className="flex h-2.5 overflow-hidden rounded-full bg-white/10" role="img" aria-label={`سهم دریافتی ${faNum(inShare)} درصد`}>
                  <motion.span
                    className="h-full rounded-full bg-brand-400"
                    initial={{ width: 0 }}
                    animate={{ width: `${inShare}%` }}
                    transition={{ duration: 1.1, delay: 0.35, ease: EASE_OUT }}
                  />
                  <motion.span
                    className="h-full flex-1 rounded-full bg-[#ff7b72]"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  />
                </div>
              </div>

              <div className="relative mt-auto grid grid-cols-2 gap-2 pt-5">
                <div className="rounded-2xl bg-white/[0.07] p-3.5 ring-1 ring-inset ring-white/10">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70">
                    <ArrowDownLeft aria-hidden="true" className="size-3.5 text-brand-300" />
                    دریافتی در جریان
                  </p>
                  <p className="mt-1 font-black tabular-nums">{formatCompact(stats.inPending.sum)}</p>
                  <p className="text-[11px] text-white/55">{faNum(stats.inPending.count)} چک</p>
                </div>
                <div className="rounded-2xl bg-white/[0.07] p-3.5 ring-1 ring-inset ring-white/10">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-white/70">
                    <ArrowUpRight aria-hidden="true" className="size-3.5 text-[#ff9b94]" />
                    پرداختی در جریان
                  </p>
                  <p className="mt-1 font-black tabular-nums">{formatCompact(stats.outPending.sum)}</p>
                  <p className="text-[11px] text-white/55">{faNum(stats.outPending.count)} چک</p>
                </div>
              </div>
            </motion.div>
          </section>

          {/* ───────────── هشدار معوقه ───────────── */}
          {stats.overdue.count > 0 ? (
            <motion.div
              role="alert"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.25, duration: 0.4 }}
              className="flex flex-wrap items-center gap-4 rounded-[1.5rem] border border-state-error/25 bg-gradient-to-l from-state-error/[0.08] to-white p-4 sm:p-5"
            >
              <span className="relative grid size-11 shrink-0 place-items-center rounded-2xl bg-state-error text-white">
                <span aria-hidden="true" className="cv-ping absolute inset-0 rounded-2xl bg-state-error" />
                <AlertTriangle aria-hidden="true" className="relative size-5" />
              </span>
              <div className="min-w-48 flex-1">
                <p className="font-black text-state-error-ink">سررسیدهای گذشته</p>
                <p className="mt-0.5 text-sm text-neutral-700">
                  {faNum(stats.overdue.count)} چک در جریان از سررسیدش گذشته است ({formatCompact(stats.overdue.sum)}).
                </p>
              </div>
              <Link
                to="/cheques?status=pending&sort=due-asc"
                className="inline-flex items-center gap-1.5 rounded-full bg-state-error px-4 py-2 text-sm font-bold text-white transition-[background-color,transform] hover:-translate-x-0.5 hover:bg-state-error-ink"
              >
                بررسی معوقه‌ها
                <ArrowLeft aria-hidden="true" className="size-4" />
              </Link>
            </motion.div>
          ) : null}

          {/* ───────────── موقعیت مالی ───────────── */}
          <section aria-label="موقعیت مالی" className="grid gap-4 lg:grid-cols-[1.35fr_1fr_1fr]">
            <div className="cv-navy-card relative overflow-hidden rounded-[1.5rem] p-5 text-white shadow-lg sm:p-6">
              <div aria-hidden="true" className="cv-dots-light absolute inset-0 opacity-50" />
              <span aria-hidden="true" className="absolute -end-8 -top-8 size-28 rounded-full bg-brand-400/20 blur-2xl" />
              <div className="relative flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-white/75">خالص کلی</p>
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold tabular-nums",
                    financePositive
                      ? "bg-brand-400/20 text-brand-100"
                      : financeNegative
                        ? "bg-[#ff7b72]/20 text-[#ffb4ae]"
                        : "bg-white/10 text-white/80",
                  )}
                >
                  {financePositive ? (
                    <TrendingUp aria-hidden="true" className="size-3.5" />
                  ) : financeNegative ? (
                    <TrendingDown aria-hidden="true" className="size-3.5" />
                  ) : (
                    <Minus aria-hidden="true" className="size-3.5" />
                  )}
                  {financeVerdict.label}
                </span>
              </div>
              <p className="relative mt-2 text-3xl font-black tracking-tight tabular-nums sm:text-4xl">
                <AnimatedNumber value={finance.net} format={(n) => formatSignedAmount(n)} duration={1.3} />
              </p>
              <p className="relative mt-1 max-w-md text-xs leading-5 text-white/60">
                {financePositive
                  ? "درآمدها و چک‌های دریافتی بیشتر از خروجی‌هاست — وضعیت مثبت."
                  : financeNegative
                    ? "هزینه‌ها و چک‌های پرداختی از درآمدها و چک‌های دریافتی بیشتر است — وضعیت منفی."
                    : "درآمدها و خروجی‌ها تقریباً برابرند — وضعیت متعادل."}
              </p>
              <div className="relative mt-5 grid grid-cols-3 gap-2">
                <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-inset ring-white/10">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-white/70">
                    <ArrowDownLeft aria-hidden="true" className="size-3 text-brand-300" /> درآمد ماه
                  </p>
                  <p className="mt-1 text-sm font-black tabular-nums">{formatCompact(financeMonthly.income)}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-inset ring-white/10">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-white/70">
                    <ArrowUpRight aria-hidden="true" className="size-3 text-[#ff9b94]" /> هزینهٔ ماه
                  </p>
                  <p className="mt-1 text-sm font-black tabular-nums">{formatCompact(financeMonthly.expense)}</p>
                </div>
                <div className="rounded-2xl bg-white/[0.07] p-3 ring-1 ring-inset ring-white/10">
                  <p className="flex items-center gap-1 text-[11px] font-semibold text-white/70">
                    <ReceiptText aria-hidden="true" className="size-3 text-brand-100" /> چک‌خالص
                  </p>
                  <p className="mt-1 text-sm font-black tabular-nums">
                    {finance.chequeNet >= 0 ? "+ " : "− "}{formatCompact(Math.abs(finance.chequeNet))}
                  </p>
                </div>
              </div>
            </div>

            <Link
              to="/transactions"
              className="group flex flex-col justify-between rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-brand-50 text-brand-700">
                <ArrowDownLeft className="size-5" strokeWidth={2.4} />
              </span>
              <div className="mt-4">
                <p className="text-sm font-semibold text-muted-foreground">درآمد ماه جاری</p>
                <p className="mt-1 text-2xl font-black tabular-nums text-state-success-ink">
                  <AnimatedNumber value={financeMonthly.income} format={formatCompact} duration={1.1} />
                </p>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {faNum(financeMonthly.incomeCount)} تراکنش · {formatCompact(financeMonthly.recurringIncome)} تکرارشونده
              </p>
            </Link>

            <Link
              to="/transactions"
              className="group flex flex-col justify-between rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-neutral-100 text-navy-900">
                <ArrowUpRight className="size-5" strokeWidth={2.4} />
              </span>
              <div className="mt-4">
                <p className="text-sm font-semibold text-muted-foreground">هزینهٔ ماه جاری</p>
                <p className="mt-1 text-2xl font-black tabular-nums text-navy-900">
                  <AnimatedNumber value={financeMonthly.expense} format={formatCompact} duration={1.1} />
                </p>
              </div>
              <p className="mt-1 text-xs text-muted-foreground">
                {faNum(financeMonthly.expenseCount)} تراکنش · {formatCompact(financeMonthly.recurringExpense)} تکرارشونده
              </p>
            </Link>
          </section>

          {/* ───────────── آمار ───────────── */}
          <Reveal className="grid grid-cols-2 gap-3 lg:grid-cols-4 [&>*]:min-w-0">
            <RevealItem>
              <StatCard
                icon={Clock}
                label="سررسید ۷ روز آینده"
                count={stats.week.count}
                sum={stats.week.sum}
                emptyHint="سررسیدی ندارید"
                tone={stats.week.count ? "warning" : "default"}
                to="/cheques?status=pending&sort=due-asc"
              />
            </RevealItem>
            <RevealItem>
              <StatCard
                icon={AlertTriangle}
                label="معوقه"
                count={stats.overdue.count}
                sum={stats.overdue.sum}
                emptyHint="هیچ چکی عقب نیفتاده"
                tone={stats.overdue.count ? "danger" : "default"}
                to="/cheques?status=pending&sort=due-asc"
              />
            </RevealItem>
            <RevealItem>
              <StatCard
                icon={XCircle}
                label="برگشتی"
                count={stats.bounced.count}
                sum={stats.bounced.sum}
                emptyHint="بدون مورد برگشتی"
                tone={stats.bounced.count ? "danger" : "default"}
                to="/cheques?status=bounced"
              />
            </RevealItem>
            <RevealItem>
              <StatCard
                icon={CheckCircle2}
                label="پاس‌شده"
                count={stats.cleared.count}
                sum={stats.cleared.sum}
                emptyHint="هنوز چیزی پاس نشده"
                tone={stats.cleared.count ? "success" : "default"}
                to="/cheques?status=cleared"
              />
            </RevealItem>
          </Reveal>

          {/* ───────────── خط زمانی ۳۰ روز ───────────── */}
          <section>
            <SectionHeader
              title="سررسیدهای ۳۰ روز آینده"
              subtitle="روی هر روز بزنید تا چک‌هایش را ببینید"
              action={
                <Link
                  to="/calendar"
                  className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-sm font-bold text-brand-700 shadow-sm ring-1 ring-border/70 transition-colors hover:bg-brand-50"
                >
                  <CalendarDays aria-hidden="true" className="size-4" />
                  تقویم کامل
                </Link>
              }
            />
            {dueDays.length ? (
              <Reveal
                inView
                className="cv-chip-scroll -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-3 pt-1 sm:-mx-6 sm:px-6"
              >
                {dueDays.map(({ key, list }) => {
                  const date = new Date(`${key}T12:00:00`);
                  const j = toJalali(date);
                  const total = list.reduce((sum, c) => sum + c.amount, 0);
                  const inCount = list.filter((c) => c.direction === "in").length;
                  const outCount = list.length - inCount;
                  const isToday = key === today;
                  return (
                    <RevealItem key={key} className="shrink-0 snap-start">
                      <Link
                        to={`/cheques?due=${key}`}
                        className={cn(
                          "group block w-40 overflow-hidden rounded-[1.25rem] border bg-card shadow-sm transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:shadow-md",
                          isToday ? "border-brand-500 ring-4 ring-brand-500/15" : "border-border/70",
                        )}
                      >
                        <div
                          className={cn(
                            "flex items-center justify-between px-3.5 py-2 text-[11px] font-bold",
                            isToday ? "bg-brand-600 text-white" : "bg-neutral-50 text-muted-foreground",
                          )}
                        >
                          <span>{isToday ? "امروز" : WEEKDAYS_LONG[persianWeekday(date)]}</span>
                          <span className="tabular-nums">{faNum(list.length)} چک</span>
                        </div>
                        <div className="p-3.5">
                          <p className="text-3xl font-black leading-none tabular-nums">
                            {faNum(j.jd)}
                            <span className="ms-1.5 text-sm font-bold text-muted-foreground">{JALALI_MONTHS[j.jm - 1]}</span>
                          </p>
                          <div className="mt-3 flex items-center gap-1.5 text-[11px] font-bold">
                            {inCount ? (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-brand-50 px-1.5 py-0.5 text-brand-700">
                                <ArrowDownLeft aria-hidden="true" className="size-3" />
                                {faNum(inCount)}
                              </span>
                            ) : null}
                            {outCount ? (
                              <span className="inline-flex items-center gap-0.5 rounded-full bg-neutral-100 px-1.5 py-0.5 text-navy-900">
                                <ArrowUpRight aria-hidden="true" className="size-3" />
                                {faNum(outCount)}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-2 text-sm font-black tabular-nums">{formatCompact(total)}</p>
                        </div>
                      </Link>
                    </RevealItem>
                  );
                })}
              </Reveal>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="سررسیدی در ۳۰ روز آینده ندارید"
                description="چک‌های در جریان فعلی همه برای بعد از این بازه‌اند یا اصلاً چکی ثبت نشده است."
              />
            )}
          </section>

          {/* ───────────── نمودار + نزدیک‌ترین‌ها ───────────── */}
          <section className="grid grid-cols-1 gap-4 lg:grid-cols-[1.25fr_1fr] [&>*]:min-w-0">
            <Suspense fallback={<div className="cv-skeleton h-[22rem] rounded-[1.5rem]" />}>
              <CashflowChart cheques={cheques} />
            </Suspense>

            <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-sm">
              <SectionHeader
                title="نزدیک‌ترین سررسیدها"
                action={
                  <Link
                    to="/cheques"
                    className="inline-flex items-center gap-1 text-sm font-bold text-brand-700 underline-offset-4 hover:underline"
                  >
                    همهٔ چک‌ها
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </Link>
                }
              />
              {upcoming.length ? (
                <Reveal as="ul" inView className="-mx-2 space-y-1">
                  {upcoming.map((cheque) => (
                    <RevealItem
                      as="li"
                      key={cheque.id}
                      className="group flex items-center gap-3 rounded-2xl px-2 py-2.5 transition-colors hover:bg-neutral-50"
                    >
                      <DirectionIcon direction={cheque.direction} className="size-10 rounded-xl" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-black">{cheque.counterparty || "بدون طرف حساب"}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-muted-foreground tabular-nums">
                          {formatJalali(cheque.dueDate)}
                          <DueChip cheque={cheque} today={today} />
                        </p>
                      </div>
                      <AmountText cheque={cheque} compact signed className="text-sm" />
                      <ChequeActionsMenu cheque={cheque} onEdit={openEdit} className="-me-1" />
                    </RevealItem>
                  ))}
                </Reveal>
              ) : (
                <EmptyState
                  mascot
                  className="border-none px-2 py-4"
                  title="هنوز چکی در جریان نیست"
                  description="اولین چک را ثبت کنید تا داشبورد، تقویم و نمودار جریان نقدی جان بگیرد."
                  action={
                    <Button size="sm" onClick={openNew} className="rounded-full">
                      <Plus aria-hidden="true" className="size-4" />
                      ثبت اولین چک
                    </Button>
                  }
                />
              )}
            </div>
          </section>

          {/* میانبر کوچک به فهرست کامل برای موبایل */}
          <Link
            to="/cheques"
            className="flex items-center justify-between gap-3 rounded-[1.5rem] bg-navy-900 p-5 text-white shadow-md transition-transform hover:-translate-y-0.5 md:hidden"
          >
            <span className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-white/10">
                <ReceiptText aria-hidden="true" className="size-5" />
              </span>
              <span>
                <span className="block font-black">همهٔ چک‌ها</span>
                <span className="text-xs text-white/65">{faNum(cheques.length)} چک ثبت‌شده</span>
              </span>
            </span>
            <ArrowLeft aria-hidden="true" className="size-5" />
          </Link>
        </>
      )}

      <ChequeDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((current) => ({ ...current, open }))}
        initial={dialog.initial}
      />
    </div>
  );
}
