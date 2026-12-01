/**
 * فهرست چک‌ها — جست‌وجو، فیلتر وضعیت/نوع/بانک، مرتب‌سازی و عملیات هر چک.
 * لینک‌های عمیق: ?new=1 برای باز شدن فرم ثبت و ?due=YYYY-MM-DD برای فیلتر روز سررسید.
 */

import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Plus, ReceiptText, Search, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChequeDialog } from "@/components/cheques/ChequeDialog.jsx";
import { ChequeActionsMenu } from "@/components/cheques/ChequeActionsMenu.jsx";
import { ChequeCard } from "@/components/cheques/ChequeCard.jsx";
import {
  AmountText,
  DemoNotice,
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
import { cn } from "@/lib/utils";

const STATUS_CHIPS = [
  { key: "all", label: "همه" },
  { key: "pending", label: STATUS_META.pending.label },
  { key: "cleared", label: STATUS_META.cleared.label },
  { key: "bounced", label: STATUS_META.bounced.label },
  { key: "cancelled", label: STATUS_META.cancelled.label },
];

const SORT_OPTIONS = [
  { key: "due-asc", label: "سررسید: نزدیک‌ترین" },
  { key: "due-desc", label: "سررسید: دیرترین" },
  { key: "amount-desc", label: "مبلغ: بیشترین" },
  { key: "amount-asc", label: "مبلغ: کمترین" },
  { key: "created-desc", label: "جدیدترین ثبت" },
];

export default function ChequesPage() {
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
    const needle = query.trim();
    const list = cheques.filter((cheque) => {
      if (status !== "all" && cheque.status !== status) return false;
      if (direction !== "all" && cheque.direction !== direction) return false;
      if (bank !== "all" && cheque.bank !== bank) return false;
      if (dueFilter && cheque.dueDate !== dueFilter) return false;
      if (needle) {
        const haystack = `${cheque.counterparty} ${cheque.bank} ${cheque.number} ${cheque.note}`;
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

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold tracking-tight">چک‌ها</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            ثبت، پیگیری و مدیریت همهٔ چک‌های دریافتی و پرداختی.
          </p>
        </div>
        <Button
          onClick={() => setDialog({ open: true, initial: null })}
        >
          <Plus aria-hidden="true" className="size-4" />
          ثبت چک جدید
        </Button>
      </section>

      {isLocalMode() && !isPending ? <DemoNotice /> : null}

      {isError ? (
        <Card className="border-destructive/40">
          <CardContent className="flex flex-col items-start gap-3 p-surface">
            <p className="text-sm font-semibold text-state-error-ink">
              {error?.message || "دریافت چک‌ها انجام نشد"}
            </p>
            <Button variant="outline" size="sm" onClick={() => refetch()}>
              تلاش دوباره
            </Button>
          </CardContent>
        </Card>
      ) : null}

      {isPending ? (
        <div className="space-y-3">
          <SkeletonBlock className="h-10 w-72" />
          <SkeletonBlock className="h-12 w-full" />
          {["", "", "", "", ""].map((_, index) => (
            <SkeletonBlock key={index} className="h-16 w-full" />
          ))}
        </div>
      ) : (
        <>
          {/* نشانگرهای وضعیت با شمارنده */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="فیلتر وضعیت">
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
                    "inline-flex items-center gap-1.5 rounded-pill border px-3.5 py-1.5 text-sm font-semibold transition-colors duration-150",
                    active
                      ? "border-transparent bg-primary text-primary-foreground shadow-sm"
                      : "border-border bg-card text-muted-foreground hover:border-ring hover:text-foreground",
                  )}
                >
                  {chip.label}
                  <span
                    className={cn(
                      "rounded-pill px-1.5 text-[11px] tabular-nums",
                      active ? "bg-white/20" : "bg-subtle",
                    )}
                  >
                    {faNum(counts[chip.key] ?? 0)}
                  </span>
                </button>
              );
            })}
          </div>

          {/* ابزار فیلتر و جست‌وجو */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-56 flex-1 sm:max-w-72">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute end-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />
              <Input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="جست‌وجو در نام، بانک، شماره…"
                aria-label="جست‌وجو در چک‌ها"
                className="pe-9"
              />
            </div>
            <select
              value={direction}
              onChange={(event) => setDirection(event.target.value)}
              aria-label="فیلتر نوع چک"
              className="rounded-control border border-input bg-background px-3 py-2 text-sm"
            >
              <option value="all">همهٔ انواع</option>
              <option value="in">دریافتی</option>
              <option value="out">پرداختی</option>
            </select>
            {bankOptions.length ? (
              <select
                value={bank}
                onChange={(event) => setBank(event.target.value)}
                aria-label="فیلتر بانک"
                className="rounded-control border border-input bg-background px-3 py-2 text-sm"
              >
                <option value="all">همهٔ بانک‌ها</option>
                {bankOptions.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            ) : null}
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value)}
              aria-label="ترتیب نمایش"
              className="rounded-control border border-input bg-background px-3 py-2 text-sm"
            >
              {SORT_OPTIONS.map((option) => (
                <option key={option.key} value={option.key}>
                  {option.label}
                </option>
              ))}
            </select>
            {hasActiveFilters ? (
              <Button variant="ghost" size="sm" onClick={clearFilters}>
                <X aria-hidden="true" className="size-4" />
                پاک‌کردن فیلترها
              </Button>
            ) : null}
          </div>

          {dueFilter ? (
            <button
              type="button"
              onClick={removeDueFilter}
              className="inline-flex items-center gap-1.5 rounded-pill bg-state-info/10 px-3 py-1.5 text-xs font-semibold text-state-info-ink"
            >
              سررسید: {formatJalali(dueFilter)}
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : null}

          {/* خلاصهٔ نتایج */}
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {faNum(filtered.length)} چک
            {filtered.length ? (
              <>
                {" · "}دریافتی {formatCompact(filteredSums.inSum)}
                {" · "}پرداختی {formatCompact(filteredSums.outSum)}
              </>
            ) : null}
          </p>

          {/* فهرست */}
          {filtered.length === 0 ? (
            cheques.length === 0 ? (
              <EmptyState
                icon={ReceiptText}
                title="هنوز چکی ثبت نشده است"
                description="با ثبت اولین چک، داشبورد و تقویم سررسید هم فعال می‌شود."
                action={
                  <Button
                    size="sm"
                    onClick={() => setDialog({ open: true, initial: null })}
                  >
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
                  <Button variant="outline" size="sm" onClick={clearFilters}>
                    پاک‌کردن فیلترها
                  </Button>
                }
              />
            )
          ) : (
            <>
              {/* جدول دسکتاپ */}
              <div className="hidden overflow-hidden rounded-surface border bg-card shadow-sm md:block">
                <Table>
                  <TableHeader>
                    <TableRow className="bg-subtle/60 hover:bg-subtle/60">
                      <TableHead>نوع و وضعیت</TableHead>
                      <TableHead>چک</TableHead>
                      <TableHead>طرف حساب</TableHead>
                      <TableHead className="text-end">مبلغ</TableHead>
                      <TableHead>سررسید</TableHead>
                      <TableHead className="w-12">
                        <span className="sr-only">اقدامات</span>
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filtered.map((cheque) => (
                      <TableRow key={cheque.id}>
                        <TableCell>
                          <div className="flex flex-col items-start gap-1.5">
                            <span
                              className={cn(
                                "inline-flex rounded-pill px-2 py-0.5 text-[11px] font-semibold",
                                cheque.direction === "in"
                                  ? "bg-state-success/10 text-state-success-ink"
                                  : "bg-state-error/10 text-state-error-ink",
                              )}
                            >
                              {cheque.direction === "in" ? "دریافتی" : "پرداختی"}
                            </span>
                            <StatusBadge status={cheque.status} />
                          </div>
                        </TableCell>
                        <TableCell>
                          <p className="text-sm font-medium">{cheque.bank || "بدون بانک"}</p>
                          {cheque.number ? (
                            <p className="mt-0.5 text-xs text-muted-foreground tabular-nums">
                              شماره: {cheque.number}
                            </p>
                          ) : null}
                        </TableCell>
                        <TableCell>
                          <p className="max-w-52 truncate text-sm font-bold">
                            {cheque.counterparty || "—"}
                          </p>
                          {cheque.note ? (
                            <p className="mt-0.5 max-w-52 truncate text-xs text-muted-foreground">
                              {cheque.note}
                            </p>
                          ) : null}
                        </TableCell>
                        <TableCell className="text-end">
                          <AmountText cheque={cheque} className="text-sm" />
                        </TableCell>
                        <TableCell>
                          <DueDateText cheque={cheque} />
                          <div className="mt-1">
                            <DueChip cheque={cheque} today={today} />
                          </div>
                        </TableCell>
                        <TableCell>
                          <ChequeActionsMenu cheque={cheque} onEdit={openEdit} />
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* کارت‌های موبایل */}
              <div className="grid gap-3 md:hidden">
                {filtered.map((cheque) => (
                  <ChequeCard key={cheque.id} cheque={cheque} onEdit={openEdit} />
                ))}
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
