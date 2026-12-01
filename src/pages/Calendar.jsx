/**
 * تقویم سررسید — نمای ماه شمسی با نقاط رنگی روزهای دارای چک و پنل جزئیات روز.
 */

import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Landmark } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ChequeDialog } from "@/components/cheques/ChequeDialog.jsx";
import { ChequeActionsMenu } from "@/components/cheques/ChequeActionsMenu.jsx";
import {
  AmountText,
  DemoNotice,
  DueChip,
  EmptyState,
  SkeletonBlock,
  StatusBadge,
} from "@/components/cheques/bits.jsx";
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
import { cn } from "@/lib/utils";

const MAX_DOTS = 4;

export default function CalendarPage() {
  const { data, isPending, refetch, isError, error } = useCheques();
  const cheques = useMemo(() => data ?? [], [data]);

  const today = todayKey();
  const now = toJalali(new Date());
  const [view, setView] = useState(() => ({ jy: now.jy, jm: now.jm }));
  const [selected, setSelected] = useState(today);
  const [dialog, setDialog] = useState({ open: false, initial: null });

  /** چک‌ها بر اساس روز سررسید — برای نقاط تقویم و پنل روز. */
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

  const grid = useMemo(() => jalaliMonthGrid(view.jy, view.jm, new Date()), [view]);
  const selectedList = byDue.get(selected) ?? [];
  const selectedTotal = selectedList.reduce(
    (sum, cheque) => sum + (cheque.status === "pending" ? cheque.amount : 0),
    0,
  );

  const goMonth = (delta) => {
    setView((current) => shiftJalaliMonth(current.jy, current.jm, delta));
  };

  const goToday = () => {
    setView({ jy: now.jy, jm: now.jm });
    setSelected(today);
  };

  const openEdit = (cheque) => setDialog({ open: true, initial: cheque });

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">تقویم سررسید</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            دید ماهانهٔ چک‌های سررسیدشونده؛ روزی را انتخاب کنید تا جزئیاتش را ببینید.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" onClick={() => goMonth(-1)} aria-label="ماه قبل">
            <ChevronRight aria-hidden="true" className="size-4" />
          </Button>
          <button
            type="button"
            onClick={goToday}
            className="min-w-36 rounded-control px-2 text-center text-base font-extrabold transition-colors hover:bg-subtle focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring tabular-nums"
            aria-live="polite"
          >
            {monthTitle(view.jy, view.jm)}
          </button>
          <Button variant="outline" size="icon" onClick={() => goMonth(1)} aria-label="ماه بعد">
            <ChevronLeft aria-hidden="true" className="size-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={goToday} className="text-muted-foreground">
            امروز
          </Button>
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
        <div className="space-y-3">
          <SkeletonBlock className="h-96 w-full" />
          <SkeletonBlock className="h-40 w-full" />
        </div>
      ) : (
        <>
          {/* راهنمای رنگ‌ها */}
          <div className="flex flex-wrap items-center gap-4 text-xs text-muted-foreground">
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-state-success" />
              سررسید چک دریافتی
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-state-error" />
              سررسید چک پرداختی
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span aria-hidden="true" className="size-2 rounded-full bg-subtle border border-border" />
              چک پاس/برگشتی/باطل شده
            </span>
          </div>

          {/* شبکهٔ ماه */}
          <div className="overflow-hidden rounded-surface border bg-card shadow-sm" role="grid" aria-label={`تقویم ${monthTitle(view.jy, view.jm)}`}>
            <div className="grid grid-cols-7 border-b bg-subtle/50">
              {WEEKDAYS_SHORT.map((day) => (
                <div key={day} className="py-2.5 text-center text-xs font-bold text-muted-foreground">
                  {day}
                </div>
              ))}
            </div>
            <div className="grid grid-cols-7">
              {Array.from({ length: grid.padding }, (_, index) => (
                <div key={`pad-${index}`} className="cv-day-cell bg-subtle/30" aria-hidden="true" />
              ))}
              {grid.days.map((day) => {
                const list = byDue.get(day.key) ?? [];
                const pendingCount = list.filter((c) => c.status === "pending").length;
                const isSelected = selected === day.key;
                return (
                  <button
                    key={day.key}
                    type="button"
                    role="gridcell"
                    aria-selected={isSelected}
                    aria-label={`${formatJalali(day.key, { withWeekday: true })}${pendingCount ? ` — ${faNum(pendingCount)} چک در جریان` : ""}`}
                    onClick={() => setSelected(day.key)}
                    className={cn(
                      "cv-day-cell relative flex aspect-[1/0.95] flex-col items-center justify-center gap-1 border-b border-s transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring sm:aspect-auto sm:py-2.5",
                      day.isFriday && "text-state-error-ink/80",
                      list.length ? "font-semibold" : "text-muted-foreground",
                      isSelected
                        ? "bg-brand-600/10 ring-2 ring-inset ring-brand-600"
                        : "hover:bg-subtle",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-7 place-items-center rounded-pill text-sm tabular-nums",
                        day.isToday && "bg-brand-700 font-bold text-white",
                      )}
                    >
                      {faNum(day.jd)}
                    </span>
                    <span className="flex h-1.5 items-center gap-0.5" aria-hidden="true">
                      {list.slice(0, MAX_DOTS).map((cheque) => (
                        <span
                          key={cheque.id}
                          className={cn(
                            "size-1.5 rounded-full",
                            cheque.status !== "pending"
                              ? "bg-neutral-300"
                              : cheque.direction === "in"
                                ? "bg-state-success"
                                : "bg-state-error",
                          )}
                        />
                      ))}
                      {list.length > MAX_DOTS ? (
                        <span className="text-[9px] font-bold leading-none text-muted-foreground">
                          +
                        </span>
                      ) : null}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* پنل روز انتخاب‌شده */}
          <section aria-live="polite">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-extrabold tabular-nums">
                {formatJalali(selected, { withWeekday: true })}
              </h2>
              {selectedTotal > 0 ? (
                <p className="rounded-pill bg-subtle px-3 py-1 text-sm font-bold tabular-nums">
                  جاری در جریان: {formatCompact(selectedTotal)}
                </p>
              ) : null}
            </div>
            {selectedList.length ? (
              <div className="divide-y overflow-hidden rounded-surface border bg-card shadow-sm">
                {selectedList.map((cheque) => (
                  <div key={cheque.id} className="flex flex-wrap items-center gap-x-4 gap-y-2 px-4 py-3">
                    <div className="min-w-44 flex-1">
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
                    </div>
                    <AmountText cheque={cheque} className="text-sm" />
                    <ChequeActionsMenu cheque={cheque} onEdit={openEdit} />
                  </div>
                ))}
              </div>
            ) : (
              <EmptyState
                icon={CalendarDays}
                title="این روز سررسیدی ندارد"
                description="چکی با سررسید این روز ثبت نشده است."
                className="py-8"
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

