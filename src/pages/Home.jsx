/**
 * داشبورد چک‌وَرا — وضعیت مالی از دید چک‌ها: خالص در جریان، سررسیدهای نزدیک،
 * معوقه‌ها و دسترسی سریع به ثبت چک.
 */

import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  Clock,
  Landmark,
  Plus,
  ReceiptText,
  WifiOff,
} from "lucide-react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChequeDialog } from "@/components/cheques/ChequeDialog.jsx";
import {
  AmountText,
  DemoNotice,
  DueChip,
  EmptyState,
  SkeletonBlock,
  StatCard,
  StatusBadge,
} from "@/components/cheques/bits.jsx";
import { groupPendingByDue, isLocalMode, summarize } from "@/lib/cheques";
import { useCheques } from "@/lib/cheque-hooks";
import { formatCompact } from "@/lib/format";
import { faNum, faInt } from "@/lib/fa-num";
import { formatJalali, todayKey, WEEKDAYS_LONG, persianWeekday, toJalali, JALALI_MONTHS } from "@/lib/jalali";
import { cn } from "@/lib/utils";

export default function Home() {
  const { data, isPending, isError, error, refetch } = useCheques();
  const cheques = useMemo(() => data ?? [], [data]);
  const stats = useMemo(() => summarize(cheques), [cheques]);
  const dueDays = useMemo(() => groupPendingByDue(cheques, { days: 30 }), [cheques]);
  const [dialog, setDialog] = useState({ open: false, initial: null });

  const today = todayKey();
  const now = new Date();
  const jalaliToday = toJalali(now);

  const upcoming = useMemo(() => {
    const pending = cheques
      .filter((c) => c.status === "pending" && c.dueDate)
      .sort((a, b) => (a.dueDate < b.dueDate ? -1 : a.dueDate > b.dueDate ? 1 : 0));
    return pending.slice(0, 5);
  }, [cheques]);

  const openNew = () => setDialog({ open: true, initial: null });

  const overdueNote =
    stats.overdue.count > 0
      ? `${faNum(stats.overdue.count)} چک در جریان از سررسیدشان گذشته است (${formatCompact(stats.overdue.sum)}).`
      : null;

  return (
    <div className="space-y-6">
      {/* سرصفحهٔ خوش‌آمد */}
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
            سلام؛ دفترچهٔ چک شما آماده است.
          </h1>
          <p className="mt-1.5 text-sm text-muted-foreground tabular-nums">
            امروز {WEEKDAYS_LONG[persianWeekday(now)]} {faNum(jalaliToday.jd)}{" "}
            {JALALI_MONTHS[jalaliToday.jm - 1]} {faInt(jalaliToday.jy)}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Link to="/cheques" className={cn(buttonVariants({ variant: "outline", size: "sm" }))}>
            <ReceiptText aria-hidden="true" className="size-4" />
            فهرست چک‌ها
          </Link>
          <Button size="sm" onClick={openNew}>
            <Plus aria-hidden="true" className="size-4" />
            ثبت چک جدید
          </Button>
        </div>
      </section>

      {isLocalMode() && !isPending ? <DemoNotice /> : null}

      {isError ? (
        <Card className="border-destructive/40">
          <CardContent className="flex flex-col items-start gap-3 p-surface">
            <p className="flex items-center gap-2 text-sm font-semibold text-state-error-ink">
              <WifiOff aria-hidden="true" className="size-4" />
              {error?.message || "دریافت چک‌ها انجام نشد"}
            </p>
            {error?.status === 401 ? (
              <p className="text-sm text-muted-foreground">
                برای دسترسی به چک‌ها{" "}
                <Link to="/admin/login" className="underline">
                  وارد حساب مدیر
                </Link>{" "}
                شوید.
              </p>
            ) : null}
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {isPending ? (
        <div className="space-y-4">
          <SkeletonBlock className="h-44 w-full" />
          <div className="grid gap-3 sm:grid-cols-3">
            <SkeletonBlock className="h-28" />
            <SkeletonBlock className="h-28" />
            <SkeletonBlock className="h-28" />
          </div>
          <SkeletonBlock className="h-36 w-full" />
        </div>
      ) : (
        <>
          {overdueNote ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-surface border border-state-error/40 bg-state-error/10 px-4 py-3"
            >
              <AlertTriangle aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-state-error-ink" />
              <div>
                <p className="text-sm font-bold text-state-error-ink">سررسیدهای گذشته</p>
                <p className="mt-0.5 text-sm text-state-error-ink/90">{overdueNote}</p>
                <Link
                  to="/cheques?status=pending&sort=due-asc"
                  className="mt-1 inline-block text-xs font-bold text-state-error-ink underline underline-offset-4"
                >
                  بررسی معوقه‌ها
                </Link>
              </div>
            </div>
          ) : null}

          {/* کارت خالص در جریان + آمار */}
          <section className="grid gap-4 lg:grid-cols-5">
            <Card className="cv-hero relative overflow-hidden border-brand-800/40 bg-gradient-to-bl from-brand-900 via-brand-800 to-brand-600 text-white shadow-md lg:col-span-2">
              <CardContent className="relative z-10 flex h-full flex-col justify-between gap-4 p-6">
                <p className="text-sm font-medium text-white/80">ماندهٔ خالص چک‌های در جریان</p>
                <p
                  className={cn(
                    "text-3xl font-extrabold tabular-nums",
                    stats.net < 0 && "text-amber-200",
                  )}
                >
                  {formatCompact(stats.net)}
                </p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div className="rounded-control bg-white/12 px-3 py-2 backdrop-blur-sm">
                    <p className="text-[11px] text-white/75">دریافتی در جریان</p>
                    <p className="mt-0.5 font-bold tabular-nums">{formatCompact(stats.inPending.sum)}</p>
                    <p className="text-[11px] text-white/70">{faNum(stats.inPending.count)} چک</p>
                  </div>
                  <div className="rounded-control bg-white/12 px-3 py-2 backdrop-blur-sm">
                    <p className="text-[11px] text-white/75">پرداختی در جریان</p>
                    <p className="mt-0.5 font-bold tabular-nums">{formatCompact(stats.outPending.sum)}</p>
                    <p className="text-[11px] text-white/70">{faNum(stats.outPending.count)} چک</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid gap-3 sm:grid-cols-3 lg:col-span-3">
              <StatCard
                icon={Clock}
                label="سررسید هفتهٔ آینده"
                value={`${faNum(stats.week.count)} چک`}
                hint={stats.week.count ? formatCompact(stats.week.sum) : "سررسیدی ندارید"}
                tone={stats.week.count ? "warning" : "default"}
              />
              <StatCard
                icon={AlertTriangle}
                label="چک‌های برگشتی"
                value={`${faNum(stats.bounced.count)} چک`}
                hint={stats.bounced.count ? formatCompact(stats.bounced.sum) : "بدون مورد برگشتی"}
                tone={stats.bounced.count ? "danger" : "default"}
              />
              <StatCard
                icon={CheckCircle2}
                label="پاس‌شده‌ها"
                value={`${faNum(stats.cleared.count)} چک`}
                hint={stats.cleared.count ? formatCompact(stats.cleared.sum) : "هنوز چیزی پاس نشده"}
                tone={stats.cleared.count ? "success" : "default"}
              />
            </div>
          </section>

          {/* خط زمانی سررسیدها */}
          <section>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold">سررسیدهای ۳۰ روز آینده</h2>
              <Link
                to="/calendar"
                className="inline-flex items-center gap-1 text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
              >
                <CalendarDays aria-hidden="true" className="size-4" />
                تقویم کامل
              </Link>
            </div>
            {dueDays.length ? (
              <div className="cv-chip-scroll -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
                {dueDays.map(({ key, list }) => {
                  const date = new Date(`${key}T12:00:00`);
                  const j = toJalali(date);
                  const total = list.reduce((sum, c) => sum + c.amount, 0);
                  const hasIn = list.some((c) => c.direction === "in");
                  const hasOut = list.some((c) => c.direction === "out");
                  return (
                    <Link
                      key={key}
                      to={`/cheques?due=${key}`}
                      className={cn(
                        "min-w-36 shrink-0 snap-start rounded-surface border bg-card p-3.5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-ring hover:shadow-md",
                        key === today && "border-ring ring-2 ring-ring/30",
                      )}
                    >
                      <p className="text-[11px] text-muted-foreground">
                        {WEEKDAYS_LONG[persianWeekday(date)]}
                      </p>
                      <p className="mt-0.5 text-lg font-extrabold tabular-nums">
                        {faNum(j.jd)}{" "}
                        <span className="text-xs font-medium text-muted-foreground">
                          {JALALI_MONTHS[j.jm - 1]}
                        </span>
                      </p>
                      <div className="mt-2 flex items-center gap-1" aria-hidden="true">
                        {hasIn ? <span className="size-2 rounded-full bg-state-success" /> : null}
                        {hasOut ? <span className="size-2 rounded-full bg-state-error" /> : null}
                      </div>
                      <p className="mt-1.5 text-sm font-bold tabular-nums">{formatCompact(total)}</p>
                      <p className="text-[11px] text-muted-foreground">{faNum(list.length)} چک</p>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="سررسیدی در ۳۰ روز آینده ندارید"
                description="چک‌های در جریان فعلی همه برای بعد از این بازه‌اند یا اصلاً چکی ثبت نشده است."
              />
            )}
          </section>

          {/* نزدیک‌ترین چک‌ها */}
          <section>
            <div className="mb-3 flex items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold">نزدیک‌ترین سررسیدها</h2>
              <Link
                to="/cheques"
                className="text-sm font-medium text-brand-700 underline-offset-4 hover:underline"
              >
                مشاهدهٔ همه
              </Link>
            </div>
            {upcoming.length ? (
              <div className="divide-y overflow-hidden rounded-surface border bg-card shadow-sm">
                {upcoming.map((cheque) => (
                  <div key={cheque.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
                    <div className="min-w-40 flex-1">
                      <p className="truncate text-sm font-bold">{cheque.counterparty || "بدون طرف حساب"}</p>
                      <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
                        <Landmark aria-hidden="true" className="size-3.5 shrink-0" />
                        {cheque.bank || "بدون بانک"}
                        {cheque.number ? <span className="tabular-nums">· {cheque.number}</span> : null}
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      <StatusBadge status={cheque.status} />
                      <DueChip cheque={cheque} today={today} />
                      <span className="text-xs text-muted-foreground tabular-nums">
                        {formatJalali(cheque.dueDate)}
                      </span>
                    </div>
                    <AmountText cheque={cheque} className="text-sm" />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={ReceiptText}
                title="هنوز چکی ثبت نشده است"
                description="اولین چک را ثبت کنید تا داشبورد، تقویم سررسید و آمار جریان نقدی فعال شود."
                action={
                  <Button size="sm" onClick={openNew}>
                    <Plus aria-hidden="true" className="size-4" />
                    ثبت اولین چک
                  </Button>
                }
              />
            )}
          </section>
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
