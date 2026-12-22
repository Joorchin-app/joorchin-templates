/**
 * دخل و خرج — ثبت درآمدها و هزینه‌های دورهای و یک‌باره، با خلاصهٔ ماه جاری.
 * چک‌ها یک‌باره‌اند و در صفحهٔ چک‌ها ثبت می‌شوند؛ این صفحه دربارهٔ درآمدها و
 * هزینه‌های تکرارشونده و یک‌بارهٔ مالک است.
 * لینک عمیق: ?new=1 برای باز شدن فرم.
 */

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  Plus,
  Search,
  SlidersHorizontal,
  Wallet,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/select";
import { TransactionActionsMenu } from "@/components/transactions/TransactionActionsMenu.jsx";
import { TransactionDialog } from "@/components/transactions/TransactionDialog.jsx";
import { EmptyState, SkeletonBlock } from "@/components/cheques/bits.jsx";
import { useTransactions } from "@/lib/transaction-hooks";
import { formatCompact } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import { formatJalali, todayKey } from "@/lib/jalali";
import {
  KIND_META,
  monthlyEquivalent,
  nextOccurrence,
  RECURRENCE_LABELS,
  summarizeTransactions,
} from "@/lib/transactions";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

const KIND_CHIPS = [
  { key: "all", label: "همه" },
  { key: "income", label: "درآمد", icon: ArrowDownLeft },
  { key: "expense", label: "هزینه", icon: ArrowUpRight },
];

const RECURRENCE_OPTIONS = [
  { key: "all", label: "همهٔ تکرارها" },
  { key: "one-time", label: "یک‌باره" },
  { key: "weekly", label: "هفتگی" },
  { key: "monthly", label: "ماهانه" },
  { key: "yearly", label: "سالانه" },
];

const SORT_OPTIONS = [
  { key: "next-asc", label: "بعدی: نزدیک‌ترین" },
  { key: "amount-desc", label: "مبلغ: بیشترین" },
  { key: "amount-asc", label: "مبلغ: کمترین" },
  { key: "created-desc", label: "جدیدترین ثبت" },
];

/** یکسان‌سازی متن برای جست‌وجو: ارقام فارسی/عربی → لاتین، ی/ک عربی → فارسی. */
function normalize(text) {
  return String(text ?? "")
    .replace(/[۰-۹]/g, (d) => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, (d) => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)))
    .replace(/ي/g, "ی")
    .replace(/ك/g, "ک")
    .replace(/\u200c/g, " ")
    .toLowerCase();
}

const rowMotion = {
  layout: "position",
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, transition: { duration: 0.12 } },
  transition: { duration: 0.28, ease: [0.16, 1, 0.3, 1] },
};

function KindIcon({ kind, className }) {
  const Icon = kind === "income" ? ArrowDownLeft : ArrowUpRight;
  const isIn = kind === "income";
  return (
    <span aria-hidden="true" className={cn("grid size-11 shrink-0 place-items-center rounded-2xl", isIn ? "bg-brand-50 text-brand-700" : "bg-neutral-100 text-navy-900", className)}>
      <Icon className="size-5" strokeWidth={2.4} />
    </span>
  );
}

function AmountCell({ tx, className }) {
  const isIn = tx.kind === "income";
  return (
    <span dir="rtl" className={cn("whitespace-nowrap font-black tabular-nums tracking-tight", isIn ? "text-state-success-ink" : "text-navy-900", className)}>
      {isIn ? "+ " : "− "}
      {formatCompact(tx.amount)}
    </span>
  );
}

export default function TransactionsPage() {
  usePageTitle("دخل و خرج");
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isPending, isError, error, refetch } = useTransactions();
  const transactions = useMemo(() => data ?? [], [data]);

  const [kind, setKind] = useState("all");
  const [recurrence, setRecurrence] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("next-asc");
  const [dialog, setDialog] = useState({ open: false, initial: null });

  const newParam = searchParams.get("new");
  const dialogOpen = dialog.open || newParam === "1";

  const today = todayKey();

  const summary = useMemo(() => summarizeTransactions(transactions, today), [transactions, today]);

  const counts = useMemo(() => {
    const base = { all: transactions.length, income: 0, expense: 0 };
    for (const tx of transactions) base[tx.kind] = (base[tx.kind] || 0) + 1;
    return base;
  }, [transactions]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    const list = transactions.filter((tx) => {
      if (kind !== "all" && tx.kind !== kind) return false;
      if (recurrence !== "all" && tx.recurrence !== recurrence) return false;
      if (needle && !normalize(`${tx.note} ${RECURRENCE_LABELS[tx.recurrence] || ""} ${formatJalali(tx.date)}`).includes(needle)) return false;
      return true;
    });
    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sort === "amount-desc") return b.amount - a.amount;
      if (sort === "amount-asc") return a.amount - b.amount;
      if (sort === "created-desc") return String(b.createdAt || "") < String(a.createdAt || "") ? -1 : 1;
      const an = nextOccurrence(a, today) || "9999";
      const bn = nextOccurrence(b, today) || "9999";
      return an < bn ? -1 : an > bn ? 1 : 0;
    });
    return sorted;
  }, [transactions, kind, recurrence, query, sort, today]);

  const hasActiveFilters = kind !== "all" || recurrence !== "all" || Boolean(query);

  function clearFilters() {
    setKind("all");
    setRecurrence("all");
    setQuery("");
    if (searchParams.size) setSearchParams({}, { replace: true });
  }

  function closeDialog() {
    setDialog({ open: false, initial: null });
    if (newParam) {
      const next = new URLSearchParams(searchParams);
      next.delete("new");
      setSearchParams(next, { replace: true });
    }
  }

  const openEdit = (tx) => setDialog({ open: true, initial: tx });
  const openNew = () => setDialog({ open: true, initial: null });

  const netPositive = summary.netMonth >= 0;

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-brand-700">دفتر درآمد و هزینه</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">دخل و خرج</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            درآمدها و هزینه‌های تکرارشونده و یک‌باره را ثبت کنید؛ وضعیت خالص ماه جاری اینجا نمایش داده می‌شود.
          </p>
        </div>
        <Button onClick={openNew} className="h-11 rounded-full px-5">
          <Plus aria-hidden="true" className="size-4" />
          ثبت تراکنش جدید
        </Button>
      </section>

      {isError ? (
        <div className="flex flex-col items-start gap-3 rounded-[1.5rem] border border-state-error/30 bg-white p-5">
          <p className="text-sm font-bold text-state-error-ink">{error?.message || "دریافت تراکنش‌ها انجام نشد"}</p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            تلاش دوباره
          </Button>
        </div>
      ) : null}

      {isPending ? (
        <div className="space-y-3">
          <SkeletonBlock className="h-16 w-full" />
          <SkeletonBlock className="h-20 w-full" />
          {[0, 1, 2, 3].map((index) => (
            <SkeletonBlock key={index} className="h-20 w-full" />
          ))}
        </div>
      ) : (
        <>
          {/* خلاصهٔ ماه جاری */}
          <section aria-label="خلاصهٔ ماه جاری" className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-[1.5rem] border border-border/70 bg-white p-4 shadow-sm">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <ArrowDownLeft aria-hidden="true" className="size-3.5 text-brand-600" />
                درآمد ماه جاری
              </p>
              <p className="mt-1 text-2xl font-black tabular-nums text-state-success-ink">{formatCompact(summary.income)}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {faNum(summary.incomeCount)} تراکنش · {formatCompact(summary.recurringIncome)} تکرارشونده
              </p>
            </div>
            <div className="rounded-[1.5rem] border border-border/70 bg-white p-4 shadow-sm">
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <ArrowUpRight aria-hidden="true" className="size-3.5 text-navy-900" />
                هزینهٔ ماه جاری
              </p>
              <p className="mt-1 text-2xl font-black tabular-nums text-navy-900">{formatCompact(summary.expense)}</p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {faNum(summary.expenseCount)} تراکنش · {formatCompact(summary.recurringExpense)} تکرارشونده
              </p>
            </div>
            <div
              className={cn(
                "rounded-[1.5rem] border p-4 shadow-sm",
                netPositive ? "border-brand-200 bg-brand-50" : "border-state-error/25 bg-state-error/5",
              )}
            >
              <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
                <Wallet aria-hidden="true" className={netPositive ? "size-3.5 text-brand-700" : "size-3.5 text-state-error-ink"} />
                خالص ماه جاری
              </p>
              <p
                className={cn(
                  "mt-1 text-2xl font-black tabular-nums",
                  netPositive ? "text-brand-700" : "text-state-error-ink",
                )}
              >
                {summary.netMonth >= 0 ? "+ " : "− "}{formatCompact(Math.abs(summary.netMonth))}
              </p>
              <p className="mt-0.5 text-[11px] text-muted-foreground">
                {netPositive ? "مثبت — خالص ماه از درآمدها بیشتر است" : "منفی — هزینه‌ها از درآمدها بیشتر است"}
              </p>
            </div>
          </section>

          {/* زبانه‌های نوع */}
          <div className="cv-no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <div
              className="inline-flex gap-1 rounded-full border border-border/70 bg-white p-1 shadow-sm"
              role="tablist"
              aria-label="فیلتر نوع"
            >
              {KIND_CHIPS.map((chip) => {
                const active = kind === chip.key;
                const Icon = chip.icon;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setKind(chip.key)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active ? "text-white" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cv-txn-kind-pill-row"
                        className="absolute inset-0 rounded-full bg-navy-900"
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                      />
                    ) : null}
                    {Icon ? <Icon aria-hidden="true" className="relative size-3.5" /> : null}
                    <span className="relative">{chip.label}</span>
                    <span
                      className={cn(
                        "relative min-w-5 rounded-full px-1.5 text-center text-[11px] tabular-nums",
                        active ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-600",
                      )}
                    >
                      {faNum(counts[chip.key] ?? 0)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* ابزار فیلتر و جست‌وجو */}
          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <div className="relative flex-1">
              <Search aria-hidden="true" className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
              <input
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجو در توضیحات…"
                aria-label="جست‌وجو"
                className="h-11 w-full rounded-2xl border border-border/80 bg-white ps-10 pe-4 text-sm outline-none transition-shadow focus:border-brand-300 focus:ring-4 focus:ring-brand-500/10"
              />
            </div>
            <div className="grid grid-cols-2 gap-2 md:contents">
              <NativeSelect
                value={recurrence}
                onChange={(event) => setRecurrence(event.target.value)}
                aria-label="فیلتر تکرار"
                className="h-11 rounded-2xl border-border/80 text-sm"
                wrapperClassName="md:w-44"
              >
                {RECURRENCE_OPTIONS.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </NativeSelect>
              <NativeSelect
                value={sort}
                onChange={(event) => setSort(event.target.value)}
                aria-label="مرتب‌سازی"
                className="h-11 rounded-2xl border-border/80 text-sm"
                wrapperClassName="md:w-48"
              >
                {SORT_OPTIONS.map((option) => (
                  <option key={option.key} value={option.key}>
                    {option.label}
                  </option>
                ))}
              </NativeSelect>
            </div>
          </div>

          {/* خلاصهٔ نتایج + فیلترهای فعال */}
          <div className="flex flex-wrap items-center gap-2" aria-live="polite">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-900 px-3 py-1 text-xs font-bold text-white tabular-nums">
              <SlidersHorizontal aria-hidden="true" className="size-3.5" />
              {faNum(filtered.length)} تراکنش
            </span>
            {hasActiveFilters ? (
              <button
                type="button"
                onClick={clearFilters}
                className="ms-auto text-xs font-bold text-muted-foreground underline-offset-4 transition-colors hover:text-state-error-ink hover:underline"
              >
                پاک‌کردن همهٔ فیلترها
              </button>
            ) : null}
          </div>

          {/* فهرست */}
          {filtered.length === 0 ? (
            transactions.length === 0 ? (
              <EmptyState
                mascot
                title="هنوز تراکنشی ثبت نشده است"
                description="با ثبت اولین درآمد یا هزینه، ماه جاری و خالص مالی‌ات اینجا محاسبه می‌شود."
                action={
                  <Button onClick={openNew} className="rounded-full">
                    <Plus aria-hidden="true" className="size-4" />
                    ثبت اولین تراکنش
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon={Search}
                title="تراکنشی با این فیلترها پیدا نشد"
                description="شرایط جست‌وجو یا فیلترها را تغییر دهید."
                action={
                  <Button variant="outline" size="sm" onClick={clearFilters} className="rounded-full">
                    پاک‌کردن فیلترها
                  </Button>
                }
              />
            )
          ) : (
            <>
              {/* جدول دسکتاپ */}
              <div className="hidden overflow-hidden rounded-[1.5rem] border border-border/70 bg-white shadow-sm md:block">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-border/70 bg-neutral-50/80 text-xs text-muted-foreground">
                      <th scope="col" className="px-5 py-3 text-start font-bold">نوع</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">شرح</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">تکرار</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">بعدی</th>
                      <th scope="col" className="px-3 py-3 text-end font-bold">مبلغ</th>
                      <th scope="col" className="w-14 px-3 py-3">
                        <span className="sr-only">عملیات</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence initial={false}>
                      {filtered.map((tx) => {
                        const next = nextOccurrence(tx, today);
                        return (
                          <motion.tr
                            key={tx.id}
                            {...rowMotion}
                            className="group border-b border-border/60 transition-colors last:border-0 hover:bg-brand-50/40"
                          >
                            <td className="px-5 py-3.5">
                              <span className="inline-flex items-center gap-2 font-black">
                                <KindIcon kind={tx.kind} className="size-10 rounded-xl" />
                                <span>{KIND_META[tx.kind]?.label ?? "—"}</span>
                              </span>
                            </td>
                            <td className="px-3 py-3.5">
                              <p className="max-w-64 truncate font-bold" title={tx.note}>
                                {tx.note || (tx.kind === "income" ? "درآمد" : "هزینه")}
                              </p>
                              <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                                {formatJalali(tx.date)}
                              </p>
                            </td>
                            <td className="px-3 py-3.5">
                              <span
                                className={cn(
                                  "inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-bold",
                                  tx.recurrence === "one-time"
                                    ? "bg-neutral-100 text-neutral-600"
                                    : "bg-brand-50 text-brand-700",
                                )}
                              >
                                <CalendarDays aria-hidden="true" className="size-3" />
                                {RECURRENCE_LABELS[tx.recurrence] ?? "یک‌باره"}
                              </span>
                            </td>
                            <td className="px-3 py-3.5">
                              <span className="text-xs font-semibold tabular-nums text-foreground">
                                {next ? (tx.recurrence === "one-time" ? formatJalali(tx.date) : formatJalali(next)) : "—"}
                              </span>
                              {tx.recurrence !== "one-time" ? (
                                <p className="mt-0.5 text-[11px] text-muted-foreground">
                                  ماهانه تقریبی: {formatCompact(monthlyEquivalent(tx))}
                                </p>
                              ) : null}
                            </td>
                            <td className="px-3 py-3.5 text-end">
                              <AmountCell tx={tx} className="text-[15px]" />
                            </td>
                            <td className="px-3 py-3.5">
                              <TransactionActionsMenu tx={tx} onEdit={openEdit} />
                            </td>
                          </motion.tr>
                        );
                      })}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* کارت‌های موبایل */}
              <div className="grid gap-3 md:hidden">
                <AnimatePresence initial={false}>
                  {filtered.map((tx) => {
                    const next = nextOccurrence(tx, today);
                    return (
                      <motion.div key={tx.id} {...rowMotion}>
                        <div className="flex items-center justify-between gap-2 rounded-[1.25rem] border border-border/70 bg-white p-4 shadow-sm">
                          <div className="flex min-w-0 items-center gap-3">
                            <KindIcon kind={tx.kind} className="size-11 rounded-2xl" />
                            <div className="min-w-0">
                              <p className="truncate text-sm font-black">{tx.note || (tx.kind === "income" ? "درآمد" : "هزینه")}</p>
                              <p className="mt-0.5 text-[11px] text-muted-foreground tabular-nums">
                                {RECURRENCE_LABELS[tx.recurrence] ?? "یک‌باره"} · {formatJalali(tx.date)}
                                {next && tx.recurrence !== "one-time" ? ` · بعدی: ${formatJalali(next)}` : ""}
                              </p>
                            </div>
                          </div>
                          <div className="flex shrink-0 flex-col items-end gap-1.5">
                            <AmountCell tx={tx} className="text-sm" />
                            <TransactionActionsMenu tx={tx} onEdit={openEdit} className="-me-2" />
                          </div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </>
          )}
        </>
      )}

      <TransactionDialog
        open={dialogOpen}
        onOpenChange={(open) => (open ? setDialog({ open, initial: dialog.initial }) : closeDialog())}
        initial={dialog.initial}
      />
    </div>
  );
}
