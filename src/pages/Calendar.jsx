/**
 * تقویم سررسید — نمای ماه شمسی با نشانگر روزهای دارای چک، جمع ماه و پنل جزئیات روز.
 */

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, CalendarDays, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChequeCard } from "@/components/cheques/ChequeCard.jsx";
import { ChequeDialog } from "@/components/cheques/ChequeDialog.jsx";
import { DemoNotice, EmptyState, SkeletonBlock } from "@/components/cheques/bits.jsx";
import { isLocalMode } from "@/lib/cheques";
import { useCheques } from "@/lib/cheque-hooks";
import { formatCompact } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import {
  formatJalali,
  jalaliMonthGrid,
  monthTitle,
  shiftJalaliMonth,
  todayKey,
  toJalali,
  WEEKDAYS_SHORT,
} from "@/lib/jalali";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

const MAX_DOTS = 3;

const monthVariants = {
  enter: (dir) => ({ opacity: 0, x: dir > 0 ? -28 : 28 }),
  center: { opacity: 1, x: 0 },
  exit: (dir) => ({ opacity: 0, x: dir > 0 ? 28 : -28 }),
};

export default function CalendarPage() {
  usePageTitle("تقویم سررسید");
  const { data, isPending, refetch, isError, error } = useCheques();
  const cheques = useMemo(() => data ?? [], [data]);

  const today = todayKey();
  const now = toJalali(new Date());
  const [view, setView] = useState(() => ({ jy: now.jy, jm: now.jm, dir: 0 }));
  const [selected, setSelected] = useState(today);
  const [dialog, setDialog] = useState({ open: false, initial: null });

  /** چک‌ها بر اساس روز سررسید — برای نشانگرهای تقویم و پنل روز. */
  const byDue = useMemo(() => {
    const map = new Map();
    for (const cheque of cheques) {
      if (!cheque.dueDate) continue;
      const bucket = map.get(cheque.dueDate);
      if (bucket) bucket.push(cheque);
      else map.set(cheque.dueDate, [cheque]);
    }
    return map;
  }, [cheques]);

  const grid = useMemo(() => jalaliMonthGrid(view.jy, view.jm, new Date()), [view.jy, view.jm]);

  const monthTotals = useMemo(() => {
    let inSum = 0;
    let outSum = 0;
    let count = 0;
    for (const day of grid.days) {
      for (const cheque of byDue.get(day.key) ?? []) {
        if (cheque.status !== "pending") continue;
        count += 1;
        if (cheque.direction === "in") inSum += cheque.amount;
        else outSum += cheque.amount;
      }
    }
    return { inSum, outSum, count };
  }, [grid, byDue]);

  const selectedList = byDue.get(selected) ?? [];
  const selectedPending = selectedList.filter((c) => c.status === "pending");
  const selectedNet = selectedPending.reduce((sum, c) => sum + (c.direction === "in" ? c.amount : -c.amount), 0);

  const goMonth = (delta) => {
    setView((current) => ({ ...shiftJalaliMonth(current.jy, current.jm, delta), dir: delta }));
  };

  const goToday = () => {
    setView((current) => ({
      jy: now.jy,
      jm: now.jm,
      dir: current.jy * 12 + current.jm < now.jy * 12 + now.jm ? 1 : -1,
    }));
    setSelected(today);
  };

  const openEdit = (cheque) => setDialog({ open: true, initial: cheque });
  const openNewForDay = () => setDialog({ open: true, initial: { dueDate: selected } });
  const isCurrentMonth = view.jy === now.jy && view.jm === now.jm;

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-brand-700">برنامهٔ سررسیدها</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">تقویم سررسید</h1>
          <p className="mt-1 text-sm text-muted-foreground">روزی را انتخاب کنید تا چک‌های سررسید آن را ببینید.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-border/70">
            <span aria-hidden="true" className="size-2 rounded-full bg-brand-500" /> دریافتی
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-border/70">
            <span aria-hidden="true" className="size-2 rounded-full bg-navy-900" /> پرداختی
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 shadow-sm ring-1 ring-border/70">
            <span aria-hidden="true" className="size-2 rounded-full bg-neutral-300" /> بسته‌شده
          </span>
        </div>
      </section>

      {isLocalMode() && !isPending ? <DemoNotice /> : null}

      {isError ? (
        <EmptyState
          icon={CalendarDays}
          title="دریافت چک‌ها انجام نشد"
          description={error?.message}
          action={
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          }
        />
      ) : null}

      {isPending ? (
        <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
          <SkeletonBlock className="h-[30rem] rounded-[1.75rem]" />
          <SkeletonBlock className="h-80 rounded-[1.75rem]" />
        </div>
      ) : (
        <div className="grid grid-cols-1 items-start gap-4 lg:grid-cols-[1.6fr_1fr] [&>*]:min-w-0">
          {/* ───── شبکهٔ ماه ───── */}
          <div className="overflow-hidden rounded-[1.75rem] border border-border/70 bg-white shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 p-4 sm:p-5">
              <div className="flex items-center gap-1.5">
                <Button variant="outline" size="icon" onClick={() => goMonth(-1)} aria-label="ماه قبل" className="rounded-full">
                  <ChevronRight aria-hidden="true" className="size-4" />
                </Button>
                <div className="relative w-36 overflow-hidden text-center" aria-live="polite">
                  <AnimatePresence mode="popLayout" initial={false} custom={view.dir}>
                    <motion.p
                      key={`${view.jy}-${view.jm}`}
                      custom={view.dir}
                      variants={monthVariants}
                      initial="enter"
                      animate="center"
                      exit="exit"
                      transition={{ duration: 0.25 }}
                      className="text-lg font-black tabular-nums"
                    >
                      {monthTitle(view.jy, view.jm)}
                    </motion.p>
                  </AnimatePresence>
                </div>
                <Button variant="outline" size="icon" onClick={() => goMonth(1)} aria-label="ماه بعد" className="rounded-full">
                  <ChevronLeft aria-hidden="true" className="size-4" />
                </Button>
                {!isCurrentMonth || selected !== today ? (
                  <Button variant="ghost" size="sm" onClick={goToday} className="rounded-full text-brand-700">
                    امروز
                  </Button>
                ) : null}
              </div>
              <div className="flex gap-2 text-xs font-bold tabular-nums">
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-2.5 py-1 text-brand-700">
                  <ArrowDownLeft aria-hidden="true" className="size-3.5" />
                  {formatCompact(monthTotals.inSum)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-2.5 py-1 text-navy-900">
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  {formatCompact(monthTotals.outSum)}
                </span>
              </div>
            </div>

            <div className="p-2 sm:p-4" role="grid" aria-label={`تقویم ${monthTitle(view.jy, view.jm)}`}>
              <div className="grid grid-cols-7 pb-2" role="row">
                {WEEKDAYS_SHORT.map((day, index) => (
                  <div
                    key={day}
                    role="columnheader"
                    className={cn(
                      "py-2 text-center text-xs font-black",
                      index === 6 ? "text-state-error-ink/80" : "text-muted-foreground",
                    )}
                  >
                    {day}
                  </div>
                ))}
              </div>
              <AnimatePresence mode="wait" initial={false} custom={view.dir}>
                <motion.div
                  key={`${view.jy}-${view.jm}`}
                  custom={view.dir}
                  variants={monthVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                  className="grid grid-cols-7 gap-1 sm:gap-1.5"
                  role="rowgroup"
                >
                  {Array.from({ length: grid.padding }, (_, index) => (
                    <div key={`pad-${index}`} aria-hidden="true" />
                  ))}
                  {grid.days.map((day) => {
                    const list = byDue.get(day.key) ?? [];
                    const pending = list.filter((c) => c.status === "pending");
                    const isSelected = selected === day.key;
                    const isPast = day.key < today;
                    return (
                      <button
                        key={day.key}
                        type="button"
                        role="gridcell"
                        aria-selected={isSelected}
                        aria-label={`${formatJalali(day.key, { withWeekday: true })}${pending.length ? ` — ${faNum(pending.length)} چک در جریان` : ""}`}
                        onClick={() => setSelected(day.key)}
                        className={cn(
                          "relative flex aspect-square flex-col items-center justify-center gap-1 rounded-2xl text-sm transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring sm:aspect-[1.15/1]",
                          !isSelected && "hover:bg-neutral-50",
                          isSelected ? "text-white" : day.isFriday ? "text-state-error-ink/80" : isPast ? "text-neutral-400" : "text-foreground",
                          list.length && !isSelected && "bg-neutral-50/60",
                        )}
                      >
                        {isSelected ? (
                          <motion.span
                            layoutId="cv-cal-selected"
                            className="absolute inset-0 rounded-2xl bg-navy-900 shadow-[0_10px_20px_-10px_rgb(11_26_51/0.7)]"
                            transition={{ type: "spring", stiffness: 500, damping: 38 }}
                          />
                        ) : null}
                        {day.isToday && !isSelected ? (
                          <span aria-hidden="true" className="absolute inset-1 rounded-xl ring-2 ring-brand-500" />
                        ) : null}
                        <span className={cn("relative tabular-nums", list.length || day.isToday ? "font-black" : "font-semibold")}>
                          {faNum(day.jd)}
                        </span>
                        <span className="relative flex h-1.5 items-center gap-0.5" aria-hidden="true">
                          {list.slice(0, MAX_DOTS).map((cheque) => (
                            <span
                              key={cheque.id}
                              className={cn(
                                "size-1.5 rounded-full",
                                cheque.status !== "pending"
                                  ? "bg-neutral-300"
                                  : cheque.direction === "in"
                                    ? "bg-brand-500"
                                    : isSelected
                                      ? "bg-white"
                                      : "bg-navy-900",
                              )}
                            />
                          ))}
                          {list.length > MAX_DOTS ? (
                            <span className={cn("text-[9px] font-black leading-none", isSelected ? "text-white" : "text-muted-foreground")}>
                              +
                            </span>
                          ) : null}
                        </span>
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* ───── پنل روز ───── */}
          <section aria-live="polite" className="rounded-[1.75rem] border border-border/70 bg-white p-4 shadow-sm sm:p-5 lg:sticky lg:top-24">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-xs font-bold text-muted-foreground">
                      {selected === today ? "امروز" : selected < today ? "گذشته" : "پیش رو"}
                    </p>
                    <h2 className="mt-0.5 text-lg font-black tabular-nums">{formatJalali(selected, { withWeekday: true })}</h2>
                  </div>
                  <Button size="sm" variant="outline" onClick={openNewForDay} className="rounded-full">
                    <Plus aria-hidden="true" className="size-4" />
                    چک برای این روز
                  </Button>
                </div>

                {selectedPending.length ? (
                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-neutral-50 px-4 py-3">
                    <span className="text-xs font-bold text-muted-foreground">
                      خالص {faNum(selectedPending.length)} چک در جریان
                    </span>
                    <span
                      className={cn(
                        "text-sm font-black tabular-nums",
                        selectedNet >= 0 ? "text-state-success-ink" : "text-navy-900",
                      )}
                    >
                      {selectedNet >= 0 ? "+ " : "− "}
                      {formatCompact(Math.abs(selectedNet))}
                    </span>
                  </div>
                ) : null}

                <div className="mt-4 grid gap-3">
                  {selectedList.length ? (
                    selectedList.map((cheque, index) => (
                      <motion.div
                        key={cheque.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: index * 0.05, duration: 0.3 }}
                      >
                        <ChequeCard cheque={cheque} onEdit={openEdit} className="shadow-none" />
                      </motion.div>
                    ))
                  ) : (
                    <EmptyState
                      mascot
                      className="border-none bg-neutral-50/70 px-4 py-6"
                      title="روز آزاد!"
                      description="هیچ چکی برای این روز سررسید ندارد."
                    />
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </section>
        </div>
      )}

      <ChequeDialog
        open={dialog.open}
        onOpenChange={(open) => setDialog((current) => ({ ...current, open }))}
        initial={dialog.initial}
      />
    </div>
  );
}
