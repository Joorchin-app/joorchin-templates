/**
 * نمودار جریان نقدی هفته‌های آینده — دریافتی (سبز) در برابر پرداختی (سرمه‌ای)
 * بر اساس سررسید چک‌های در جریان. محور افقی راست‌به‌چپ است.
 */

import { useMemo } from "react";
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { formatCompact } from "@/lib/format";
import { faNum } from "@/lib/fa-num";
import { addDaysToKey, diffInDays, JALALI_MONTHS, toJalali, todayKey } from "@/lib/jalali";

const WEEKS = 8;

function shortAmount(n) {
  const abs = Math.abs(n);
  if (abs >= 1e9) return `${faNum(n / 1e9, { maximumFractionDigits: 1 })}B`;
  if (abs >= 1e6) return `${faNum(n / 1e6, { maximumFractionDigits: 0 })}M`;
  return faNum(n);
}

function weekLabel(startKey) {
  const j = toJalali(new Date(`${startKey}T12:00:00`));
  return `${faNum(j.jd)} ${JALALI_MONTHS[j.jm - 1]}`;
}

function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null;
  const row = payload[0].payload;
  return (
    <div className="rounded-xl border border-border/70 bg-white px-3 py-2 text-xs shadow-lg">
      <p className="mb-1 font-black">هفتهٔ {row.label}</p>
      <p className="flex items-center gap-1.5 text-state-success-ink">
        <span className="size-2 rounded-full bg-brand-500" />
        دریافتی: <b className="tabular-nums">{formatCompact(row.inflow)}</b>
      </p>
      <p className="flex items-center gap-1.5 text-navy-900">
        <span className="size-2 rounded-full bg-navy-900" />
        پرداختی: <b className="tabular-nums">{formatCompact(row.outflow)}</b>
      </p>
    </div>
  );
}

export function CashflowChart({ cheques }) {
  const data = useMemo(() => {
    const today = todayKey();
    const rows = Array.from({ length: WEEKS }, (_, index) => {
      const start = addDaysToKey(today, index * 7);
      return { index, label: weekLabel(start), inflow: 0, outflow: 0 };
    });
    for (const cheque of cheques ?? []) {
      if (cheque.status !== "pending" || !cheque.dueDate) continue;
      const delta = diffInDays(cheque.dueDate, today);
      if (delta < 0 || delta >= WEEKS * 7) continue;
      const row = rows[Math.floor(delta / 7)];
      if (cheque.direction === "in") row.inflow += cheque.amount;
      else row.outflow += cheque.amount;
    }
    return rows;
  }, [cheques]);

  const totals = data.reduce(
    (acc, row) => ({ inflow: acc.inflow + row.inflow, outflow: acc.outflow + row.outflow }),
    { inflow: 0, outflow: 0 },
  );

  return (
    <div className="rounded-[1.5rem] border border-border/70 bg-card p-5 shadow-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-lg font-black tracking-tight">جریان نقدی ۸ هفتهٔ آینده</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">بر اساس سررسید چک‌های در جریان</p>
        </div>
        <div className="flex gap-4 text-xs">
          <div>
            <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
              <span className="size-2.5 rounded-[4px] bg-brand-500" /> دریافتی
            </p>
            <p className="mt-0.5 font-black tabular-nums text-state-success-ink">{formatCompact(totals.inflow)}</p>
          </div>
          <div>
            <p className="flex items-center gap-1.5 font-semibold text-muted-foreground">
              <span className="size-2.5 rounded-[4px] bg-navy-900" /> پرداختی
            </p>
            <p className="mt-0.5 font-black tabular-nums text-navy-900">{formatCompact(totals.outflow)}</p>
          </div>
        </div>
      </div>
      <div className="mt-4 h-56" dir="ltr">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barGap={3} margin={{ top: 8, right: 4, left: 4, bottom: 0 }}>
            <CartesianGrid vertical={false} stroke="var(--color-neutral-200)" strokeDasharray="4 4" />
            <XAxis
              dataKey="label"
              reversed
              tickLine={false}
              axisLine={false}
              tick={{ fontSize: 11, fill: "var(--color-muted)", fontFamily: "inherit" }}
              interval={0}
              tickMargin={8}
            />
            <YAxis
              orientation="right"
              tickLine={false}
              axisLine={false}
              width={44}
              tickFormatter={shortAmount}
              tick={{ fontSize: 11, fill: "var(--color-muted)", fontFamily: "inherit" }}
            />
            <Tooltip content={<ChartTooltip />} cursor={{ fill: "rgb(11 26 51 / 0.04)", radius: 10 }} />
            <Bar dataKey="inflow" fill="var(--color-brand-500)" radius={[8, 8, 3, 3]} maxBarSize={22} animationDuration={900} />
            <Bar dataKey="outflow" fill="var(--color-navy-900)" radius={[8, 8, 3, 3]} maxBarSize={22} animationDuration={900} animationBegin={150} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

export default CashflowChart;
