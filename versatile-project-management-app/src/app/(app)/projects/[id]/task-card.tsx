"use client";

import { CalendarDays, CheckCircle2, Circle, ListChecks, MessageSquare } from "lucide-react";
import { color } from "@/lib/colors";
import { diffDays, formatDue, todayISO } from "@/lib/dates";
import { cn } from "@/lib/utils";
import type { LabelT, MemberT, TaskT } from "@/lib/types";
import { Avatar, Chip, PriorityIcon } from "@/components/ui";

export function DueChip({ due, done, className }: { due: string | null; done: boolean; className?: string }) {
  if (!due) return null;
  const diff = diffDays(due, todayISO());
  const late = !done && diff < 0;
  const today = !done && diff === 0;
  return (
    <span
      suppressHydrationWarning
      className={cn(
        "inline-flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium",
        late ? "bg-red-50 text-red-700" : today ? "bg-amber-50 text-amber-700" : "bg-slate-100 text-slate-600",
        done && "opacity-60",
        className,
      )}
    >
      <CalendarDays className="h-3 w-3" />
      {formatDue(due, done)}
    </span>
  );
}

export function TaskCard({
  task,
  labels,
  members,
  done,
  dragging,
  onOpen,
  onToggleDone,
  dragProps,
}: {
  task: TaskT;
  labels: LabelT[];
  members: MemberT[];
  done: boolean;
  dragging?: boolean;
  onOpen: () => void;
  onToggleDone: () => void;
  dragProps?: React.HTMLAttributes<HTMLDivElement>;
}) {
  const assignee = members.find((m) => m.id === task.assigneeId) ?? null;
  const taskLabels = labels.filter((l) => task.labelIds.includes(l.id));
  const subDone = task.subtasks.filter((s) => s.done).length;
  const pending = task.id < 0;

  return (
    <div
      {...dragProps}
      data-card-id={task.id}
      role="button"
      tabIndex={0}
      onClick={onOpen}
      onKeyDown={(e) => {
        if (e.key === "Enter") onOpen();
      }}
      className={cn(
        "group rounded-xl border border-slate-200 bg-white p-3 shadow-sm outline-none transition",
        "hover:border-slate-300 hover:shadow-md focus-visible:ring-2 focus-visible:ring-indigo-500",
        pending ? "opacity-70" : "cursor-grab active:cursor-grabbing",
        dragging && "opacity-40",
      )}
    >
      {taskLabels.length > 0 && (
        <div className="mb-2 flex flex-wrap gap-1">
          {taskLabels.slice(0, 3).map((l) => (
            <Chip key={l.id} colorKey={l.color}>
              {l.name}
            </Chip>
          ))}
          {taskLabels.length > 3 && <span className="text-[11px] text-slate-400">+{taskLabels.length - 3}</span>}
        </div>
      )}

      <div className="flex items-start gap-2">
        <button
          onClick={(e) => {
            e.stopPropagation();
            if (!pending) onToggleDone();
          }}
          aria-label={done ? "Mark as not done" : "Mark as done"}
          className={cn(
            "mt-0.5 shrink-0 rounded-full transition",
            done ? "text-emerald-500" : "text-slate-300 hover:text-emerald-500",
          )}
        >
          {done ? <CheckCircle2 className="h-[18px] w-[18px]" /> : <Circle className="h-[18px] w-[18px]" />}
        </button>
        <p
          className={cn(
            "line-clamp-3 flex-1 text-sm font-medium leading-snug",
            done ? "text-slate-400 line-through decoration-slate-300" : "text-slate-900",
          )}
        >
          {task.title}
        </p>
      </div>

      <div className="mt-3 flex items-center gap-2 pl-[26px]">
        <PriorityIcon priority={task.priority} />
        <DueChip due={task.dueDate} done={done} />
        {task.subtasks.length > 0 && (
          <span
            className={cn(
              "inline-flex items-center gap-1 text-[11px]",
              subDone === task.subtasks.length ? "text-emerald-600" : "text-slate-500",
            )}
          >
            <ListChecks className="h-3.5 w-3.5" />
            {subDone}/{task.subtasks.length}
          </span>
        )}
        {task.commentCount > 0 && (
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <MessageSquare className="h-3.5 w-3.5" />
            {task.commentCount}
          </span>
        )}
        <span className="ml-auto">
          <Avatar member={assignee} />
        </span>
      </div>
    </div>
  );
}

export function labelDot(colorKey: string) {
  return color(colorKey).dot;
}
