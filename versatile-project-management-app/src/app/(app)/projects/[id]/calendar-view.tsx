"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { color } from "@/lib/colors";
import { monthLabel, toISODate, todayISO } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { StatusT, TaskT } from "@/lib/types";
import { Button } from "@/components/ui";
import { useTerms } from "@/components/terms";

const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export function CalendarView({
  statuses,
  allTasks,
  visibleIds,
  onOpen,
  onNew,
}: {
  statuses: StatusT[];
  allTasks: TaskT[];
  visibleIds: Set<number>;
  onOpen: (id: number) => void;
  onNew: (date: string) => void;
}) {
  const terms = useTerms();
  const now = new Date();
  const [cursor, setCursor] = useState({ y: now.getFullYear(), m: now.getMonth() });
  const today = todayISO();

  const { cells, byDay, unscheduled } = useMemo(() => {
    const first = new Date(cursor.y, cursor.m, 1);
    const offset = (first.getDay() + 6) % 7; // Monday first
    const days = new Date(cursor.y, cursor.m + 1, 0).getDate();
    const total = Math.ceil((offset + days) / 7) * 7;
    const cells: { date: string; inMonth: boolean; day: number }[] = [];
    for (let i = 0; i < total; i++) {
      const d = new Date(cursor.y, cursor.m, 1 - offset + i);
      cells.push({ date: toISODate(d), inMonth: d.getMonth() === cursor.m, day: d.getDate() });
    }
    const byDay = new Map<string, TaskT[]>();
    let unscheduled = 0;
    for (const t of allTasks) {
      if (!visibleIds.has(t.id)) continue;
      if (!t.dueDate) {
        unscheduled++;
        continue;
      }
      byDay.set(t.dueDate, [...(byDay.get(t.dueDate) ?? []), t]);
    }
    return { cells, byDay, unscheduled };
  }, [cursor, allTasks, visibleIds]);

  const statusOf = (t: TaskT) => statuses.find((s) => s.id === t.statusId);

  function shift(delta: number) {
    setCursor((c) => {
      const d = new Date(c.y, c.m + delta, 1);
      return { y: d.getFullYear(), m: d.getMonth() };
    });
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
        <h3 className="text-sm font-semibold text-slate-900">{monthLabel(cursor.y, cursor.m)}</h3>
        <div className="flex items-center gap-1.5">
          <Button size="sm" variant="secondary" onClick={() => setCursor({ y: now.getFullYear(), m: now.getMonth() })}>
            Today
          </Button>
          <Button size="sm" variant="ghost" onClick={() => shift(-1)} aria-label="Previous month">
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <Button size="sm" variant="ghost" onClick={() => shift(1)} aria-label="Next month">
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-slate-100 bg-slate-50/60 text-center text-[11px] font-semibold uppercase tracking-wide text-slate-500">
        {WEEKDAYS.map((d) => (
          <div key={d} className="py-2">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7">
        {cells.map((cell, i) => {
          const list = byDay.get(cell.date) ?? [];
          const isToday = cell.date === today;
          return (
            <div
              key={cell.date}
              className={cn(
                "group relative min-h-[6.5rem] border-b border-r border-slate-100 p-1.5",
                !cell.inMonth && "bg-slate-50/60",
                (i + 1) % 7 === 0 && "border-r-0",
              )}
            >
              <div className="mb-1 flex items-center justify-between">
                <span
                  className={cn(
                    "flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium",
                    isToday ? "bg-indigo-600 text-white" : cell.inMonth ? "text-slate-700" : "text-slate-400",
                  )}
                >
                  {cell.day}
                </span>
                <button
                  onClick={() => onNew(cell.date)}
                  aria-label={`Add ${terms.taskLower} on ${cell.date}`}
                  className="rounded p-0.5 text-slate-400 opacity-0 transition hover:bg-slate-100 hover:text-slate-700 focus:opacity-100 group-hover:opacity-100"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="space-y-1">
                {list.slice(0, 3).map((t) => {
                  const st = statusOf(t);
                  const done = st?.category === "done";
                  return (
                    <button
                      key={t.id}
                      onClick={() => onOpen(t.id)}
                      title={t.title}
                      className={cn(
                        "flex w-full items-center gap-1.5 truncate rounded-md px-1.5 py-1 text-left text-[11px] font-medium transition hover:brightness-95",
                        done ? "bg-slate-100 text-slate-400 line-through" : color(st?.color ?? "slate").badge.split(" ").slice(0, 2).join(" "),
                      )}
                    >
                      <span className={cn("h-1.5 w-1.5 shrink-0 rounded-full", color(st?.color ?? "slate").dot)} />
                      <span className="truncate">{t.title}</span>
                    </button>
                  );
                })}
                {list.length > 3 && <p className="px-1.5 text-[11px] text-slate-400">+{list.length - 3} more</p>}
              </div>
            </div>
          );
        })}
      </div>

      {unscheduled > 0 && (
        <p className="border-t border-slate-100 px-4 py-2.5 text-xs text-slate-500">
          {unscheduled} {unscheduled === 1 ? terms.taskLower : terms.tasksLower} without a due date aren&apos;t shown here.
        </p>
      )}
    </div>
  );
}
