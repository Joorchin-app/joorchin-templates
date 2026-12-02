/**
 * فهرست چک‌ها — جست‌وجو، فیلتر وضعیت/نوع/بانک، مرتب‌سازی و عملیات هر چک.
 * لینک‌های عمیق: ?new=1 برای باز شدن فرم ثبت، ?due=YYYY-MM-DD برای فیلتر روز سررسید،
 * ?status=… و ?sort=… برای وضعیت و مرتب‌سازی اولیه.
 */

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownLeft, ArrowUpRight, CalendarDays, Landmark, Plus, Search, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { NativeSelect } from "@/components/ui/select";
import { ChequeDialog } from "@/components/cheques/ChequeDialog.jsx";
import { ChequeActionsMenu } from "@/components/cheques/ChequeActionsMenu.jsx";
import { ChequeCard } from "@/components/cheques/ChequeCard.jsx";
import {
  AmountText,
  DemoNotice,
  DirectionIcon,
  DueChip,
  DueDateText,
  EmptyState,
  SkeletonBlock,
  StatusBadge,
} from "@/components/cheques/bits.jsx";
import { isLocalMode, STATUS_META } from "@/lib/cheques";
import { useCheques } from "@/lib/cheque-hooks";
import { formatCompact } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import { formatJalali, todayKey } from "@/lib/jalali";
import { usePageTitle } from "@/lib/use-page-title";
import { cn } from "@/lib/utils";

const STATUS_CHIPS = [
  { key: "all", label: "همه" },
  { key: "pending", label: STATUS_META.pending.label },
  { key: "cleared", label: STATUS_META.cleared.label },
  { key: "bounced", label: STATUS_META.bounced.label },
  { key: "cancelled", label: STATUS_META.cancelled.label },
];

const DIRECTION_OPTIONS = [
  { key: "all", label: "همه" },
  { key: "in", label: "دریافتی", icon: ArrowDownLeft },
  { key: "out", label: "پرداختی", icon: ArrowUpRight },
];

const SORT_OPTIONS = [
  { key: "due-asc", label: "سررسید: نزدیک‌ترین" },
  { key: "due-desc", label: "سررسید: دیرترین" },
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

export default function ChequesPage() {
  usePageTitle("چک‌ها");
  const [searchParams, setSearchParams] = useSearchParams();
  const { data, isPending, isError, error, refetch } = useCheques();
  const cheques = useMemo(() => data ?? [], [data]);

  // وضعیت و مرتب‌سازی در اولین بارگیری از لینک عمیق خوانده می‌شوند.
  const [status, setStatus] = useState(() => {
    const value = searchParams.get("status");
    return STATUS_CHIPS.some((chip) => chip.key === value) ? value : "all";
  });
  const [direction, setDirection] = useState("all");
  const [bank, setBank] = useState("all");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState(() => {
    const value = searchParams.get("sort");
    return SORT_OPTIONS.some((option) => option.key === value) ? value : "due-asc";
  });
  const [dialog, setDialog] = useState({ open: false, initial: null });

  // فیلتر روز سررسید و «چک جدید» مستقیم از URL خوانده می‌شوند تا کلیک روی
  // لینک‌های داشبورد/سرصفحه حتی وقتی همین صفحه باز است هم اثر کند.
  const newParam = searchParams.get("new");
  const dueFilter = searchParams.get("due") || "";
  const dialogOpen = dialog.open || newParam === "1";

  const today = todayKey();

  const bankOptions = useMemo(() => {
    const set = new Set();
    for (const cheque of cheques) {
      if (cheque.bank) set.add(cheque.bank);
    }
    return [...set].sort((a, b) => a.localeCompare(b, "fa"));
  }, [cheques]);

  const counts = useMemo(() => {
    const base = { all: cheques.length, pending: 0, cleared: 0, bounced: 0, cancelled: 0 };
    for (const cheque of cheques) base[cheque.status] = (base[cheque.status] || 0) + 1;
    return base;
  }, [cheques]);

  const filtered = useMemo(() => {
    const needle = normalize(query.trim());
    const list = cheques.filter((cheque) => {
      if (status !== "all" && cheque.status !== status) return false;
      if (direction !== "all" && cheque.direction !== direction) return false;
      if (bank !== "all" && cheque.bank !== bank) return false;
      if (dueFilter && cheque.dueDate !== dueFilter) return false;
      if (needle) {
        const haystack = normalize(`${cheque.counterparty} ${cheque.bank} ${cheque.number} ${cheque.note}`);
        if (!haystack.includes(needle)) return false;
      }
      return true;
    });
    const sorted = [...list];
    sorted.sort((a, b) => {
      if (sort === "due-asc") return (a.dueDate || "9999") < (b.dueDate || "9999") ? -1 : 1;
      if (sort === "due-desc") return (a.dueDate || "") > (b.dueDate || "") ? -1 : 1;
      if (sort === "amount-asc") return a.amount - b.amount;
      if (sort === "amount-desc") return b.amount - a.amount;
      return String(b.createdAt || "") < String(a.createdAt || "") ? -1 : 1;
    });
    return sorted;
  }, [cheques, status, direction, bank, dueFilter, query, sort]);

  const filteredSums = useMemo(() => {
    let inSum = 0;
    let outSum = 0;
    for (const cheque of filtered) {
      if (cheque.direction === "in") inSum += cheque.amount;
      else outSum += cheque.amount;
    }
    return { inSum, outSum };
  }, [filtered]);

  const hasActiveFilters =
    status !== "all" || direction !== "all" || bank !== "all" || Boolean(dueFilter) || Boolean(query);

  function clearFilters() {
    setStatus("all");
    setDirection("all");
    setBank("all");
    setQuery("");
    if (searchParams.size) setSearchParams({}, { replace: true });
  }

  function removeDueFilter() {
    const next = new URLSearchParams(searchParams);
    next.delete("due");
    setSearchParams(next, { replace: true });
  }

  function closeDialog() {
    setDialog({ open: false, initial: null });
    if (newParam) {
      const next = new URLSearchParams(searchParams);
      next.delete("new");
      setSearchParams(next, { replace: true });
    }
  }

  const openEdit = (cheque) => setDialog({ open: true, initial: cheque });
  const openNew = () => setDialog({ open: true, initial: null });

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-bold text-brand-700">دفترچهٔ چک</p>
          <h1 className="mt-1 text-3xl font-black tracking-tight">چک‌ها</h1>
          <p className="mt-1 text-sm text-muted-foreground">ثبت، پیگیری و مدیریت همهٔ چک‌های دریافتی و پرداختی.</p>
        </div>
        <Button onClick={openNew} className="h-11 rounded-full px-5">
          <Plus aria-hidden="true" className="size-4" />
          ثبت چک جدید
        </Button>
      </section>

      {isLocalMode() && !isPending ? <DemoNotice /> : null}

      {isError ? (
        <div className="flex flex-col items-start gap-3 rounded-[1.5rem] border border-state-error/30 bg-white p-5">
          <p className="text-sm font-bold text-state-error-ink">{error?.message || "دریافت چک‌ها انجام نشد"}</p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            تلاش دوباره
          </Button>
        </div>
      ) : null}

      {isPending ? (
        <div className="space-y-3">
          <SkeletonBlock className="h-12 w-full max-w-xl rounded-full" />
          <SkeletonBlock className="h-20 w-full" />
          {[0, 1, 2, 3, 4].map((index) => (
            <SkeletonBlock key={index} className="h-20 w-full" />
          ))}
        </div>
      ) : (
        <>
          {/* زبانه‌های وضعیت */}
          <div className="cv-no-scrollbar -mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
            <div
              className="inline-flex gap-1 rounded-full border border-border/70 bg-white p-1 shadow-sm"
              role="tablist"
              aria-label="فیلتر وضعیت"
            >
              {STATUS_CHIPS.map((chip) => {
                const active = status === chip.key;
                return (
                  <button
                    key={chip.key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setStatus(chip.key)}
                    className={cn(
                      "relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active ? "text-white" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cv-status-pill"
                        className="absolute inset-0 rounded-full bg-navy-900"
                        transition={{ type: "spring", stiffness: 450, damping: 36 }}
                      />
                    ) : null}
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
          <div className="grid gap-3 rounded-[1.5rem] border border-border/70 bg-white p-3 shadow-sm md:grid-cols-[1fr_auto_auto_auto] md:items-center">
            <div className="relative">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute start-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجو در نام، بانک، شماره یا توضیحات…"
                aria-label="جست‌وجو در چک‌ها"
                className="h-11 w-full rounded-2xl border border-transparent bg-neutral-50 ps-10 text-sm transition-[border-color,background-color,box-shadow] hover:bg-neutral-100 focus:border-brand-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-brand-500/10"
              />
            </div>

            <div className="flex gap-1 rounded-2xl bg-neutral-100 p-1" role="radiogroup" aria-label="فیلتر نوع چک">
              {DIRECTION_OPTIONS.map((option) => {
                const active = direction === option.key;
                const Icon = option.icon;
                return (
                  <button
                    key={option.key}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setDirection(option.key)}
                    className={cn(
                      "relative flex flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl px-3 py-2 text-xs font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                      active ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {active ? (
                      <motion.span
                        layoutId="cv-dir-filter"
                        className="absolute inset-0 rounded-xl bg-white shadow-sm"
                        transition={{ type: "spring", stiffness: 500, damping: 38 }}
                      />
                    ) : null}
                    {Icon ? <Icon aria-hidden="true" className="relative size-3.5" strokeWidth={2.4} /> : null}
                    <span className="relative">{option.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-2 md:contents">
              {bankOptions.length ? (
                <NativeSelect
                  value={bank}
                  onChange={(event) => setBank(event.target.value)}
                  aria-label="فیلتر بانک"
                  className="h-11 rounded-2xl border-border/80 text-sm"
                  wrapperClassName="md:w-44"
                >
                  <option value="all">همهٔ بانک‌ها</option>
                  {bankOptions.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </NativeSelect>
              ) : null}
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
              {faNum(filtered.length)} چک
            </span>
            {filtered.length ? (
              <>
                <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-bold text-brand-700 tabular-nums">
                  <ArrowDownLeft aria-hidden="true" className="size-3.5" />
                  دریافتی {formatCompact(filteredSums.inSum)}
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-neutral-100 px-3 py-1 text-xs font-bold text-navy-900 tabular-nums">
                  <ArrowUpRight aria-hidden="true" className="size-3.5" />
                  پرداختی {formatCompact(filteredSums.outSum)}
                </span>
              </>
            ) : null}
            {dueFilter ? (
              <button
                type="button"
                onClick={removeDueFilter}
                className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-white px-3 py-1 text-xs font-bold text-brand-700 transition-colors hover:bg-brand-50"
              >
                <CalendarDays aria-hidden="true" className="size-3.5" />
                سررسید {formatJalali(dueFilter)}
                <X aria-hidden="true" className="size-3.5" />
                <span className="sr-only">حذف فیلتر تاریخ</span>
              </button>
            ) : null}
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
            cheques.length === 0 ? (
              <EmptyState
                mascot
                title="هنوز چکی ثبت نشده است"
                description="با ثبت اولین چک، داشبورد و تقویم سررسید هم فعال می‌شود."
                action={
                  <Button onClick={openNew} className="rounded-full">
                    <Plus aria-hidden="true" className="size-4" />
                    ثبت اولین چک
                  </Button>
                }
              />
            ) : (
              <EmptyState
                icon={Search}
                title="چکی با این فیلترها پیدا نشد"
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
                      <th scope="col" className="px-5 py-3 text-start font-bold">طرف حساب</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">بانک</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">وضعیت</th>
                      <th scope="col" className="px-3 py-3 text-start font-bold">سررسید</th>
                      <th scope="col" className="px-3 py-3 text-end font-bold">مبلغ</th>
                      <th scope="col" className="w-14 px-3 py-3">
                        <span className="sr-only">عملیات</span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence initial={false}>
                      {filtered.map((cheque) => (
                        <motion.tr
                          key={cheque.id}
                          {...rowMotion}
                          className={cn(
                            "group border-b border-border/60 transition-colors last:border-0 hover:bg-brand-50/40",
                            cheque.status === "cancelled" && "opacity-60",
                          )}
                        >
                          <td className="px-5 py-3.5">
                            <div className="flex items-center gap-3">
                              <DirectionIcon direction={cheque.direction} className="size-10 rounded-xl" />
                              <div className="min-w-0">
                                <p className="max-w-56 truncate font-black">{cheque.counterparty || "—"}</p>
                                <p className="mt-0.5 max-w-56 truncate text-xs text-muted-foreground">
                                  {cheque.note || (cheque.direction === "in" ? "چک دریافتی" : "چک پرداختی")}
                                </p>
                              </div>
                            </div>
                          </td>
                          <td className="px-3 py-3.5">
                            <p className="flex items-center gap-1.5 font-semibold">
                              <Landmark aria-hidden="true" className="size-3.5 text-muted-foreground" />
                              {cheque.bank || "بدون بانک"}
                            </p>
                            {cheque.number ? (
                              <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">شماره {cheque.number}</p>
                            ) : null}
                          </td>
                          <td className="px-3 py-3.5">
                            <StatusBadge status={cheque.status} />
                          </td>
                          <td className="px-3 py-3.5">
                            <DueDateText cheque={cheque} className="font-semibold" />
                            <div className="mt-1">
                              <DueChip cheque={cheque} today={today} />
                            </div>
                          </td>
                          <td className="px-3 py-3.5 text-end">
                            <AmountText cheque={cheque} signed className="text-[15px]" />
                          </td>
                          <td className="px-3 py-3.5">
                            <ChequeActionsMenu cheque={cheque} onEdit={openEdit} />
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* کارت‌های موبایل */}
              <div className="grid gap-3 md:hidden">
                <AnimatePresence initial={false}>
                  {filtered.map((cheque) => (
                    <motion.div key={cheque.id} {...rowMotion}>
                      <ChequeCard cheque={cheque} onEdit={openEdit} />
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </>
      )}

      <ChequeDialog
        open={dialogOpen}
        onOpenChange={(open) => (open ? setDialog({ open, initial: dialog.initial }) : closeDialog())}
        initial={dialog.initial}
      />
    </div>
  );
}
