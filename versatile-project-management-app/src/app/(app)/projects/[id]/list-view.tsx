"use client";

import { useState } from "react";
import { CheckCircle2, ChevronDown, Circle, ListChecks, MessageSquare } from "lucide-react";
import { color } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { sortTasks, type TaskActions } from "@/lib/task-ops";
import type { LabelT, MemberT, StatusT, TaskT } from "@/lib/types";
import { Avatar, Chip, PriorityBadge } from "@/components/ui";
import { useTerms } from "@/components/terms";
import { DueChip } from "./task-card";
import { QuickAdd } from "./quick-add";

export function ListView({
  statuses,
  allTasks,
  visibleIds,
  labels,
  members,
  actions,
  onOpen,
  filtering,
}: {
  statuses: StatusT[];
  allTasks: TaskT[];
  visibleIds: Set<number>;
  labels: LabelT[];
  members: MemberT[];
  actions: TaskActions;
  onOpen: (id: number) => void;
  filtering: boolean;
}) {
  const terms = useTerms();
  const [collapsed, setCollapsed] = useState<Set<number>>(new Set());

  return (
    <div className="space-y-4">
      {statuses.map((status) => {
        const rows = sortTasks(allTasks.filter((t) => t.statusId === status.id && visibleIds.has(t.id)));
        const total = allTasks.filter((t) => t.statusId === status.id).length;
        const isDone = status.category === "done";
        const isCollapsed = collapsed.has(status.id);
        return (
          <section key={status.id} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <button
              onClick={() =>
                setCollapsed((prev) => {
                  const next = new Set(prev);
                  if (next.has(status.id)) next.delete(status.id);
                  else next.add(status.id);
                  return next;
                })
              }
              className="flex w-full items-center gap-2.5 bg-slate-50/70 px-4 py-2.5 text-left transition hover:bg-slate-50"
            >
              <ChevronDown className={cn("h-4 w-4 text-slate-400 transition", isCollapsed && "-rotate-90")} />
              <span className={cn("h-2.5 w-2.5 rounded-full", color(status.color).dot)} />
              <span className="text-sm font-semibold text-slate-800">{status.name}</span>
              <span className="text-xs text-slate-400">{filtering ? `${rows.length} of ${total}` : total}</span>
            </button>

            {!isCollapsed && (
              <div>
                {rows.length === 0 && (
                  <p className="px-4 py-3 text-sm text-slate-400">
                    {filtering && total > 0 ? "No matches in this stage." : `No ${terms.tasksLower} in this stage.`}
                  </p>
                )}
                <ul className="divide-y divide-slate-100">
                  {rows.map((task) => {
                    const assignee = members.find((m) => m.id === task.assigneeId) ?? null;
                    const taskLabels = labels.filter((l) => task.labelIds.includes(l.id));
                    const subDone = task.subtasks.filter((s) => s.done).length;
                    return (
                      <li key={task.id}>
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => onOpen(task.id)}
                          onKeyDown={(e) => e.key === "Enter" && onOpen(task.id)}
                          className="flex cursor-pointer items-center gap-3 px-4 py-2.5 outline-none transition hover:bg-slate-50 focus-visible:bg-indigo-50/50"
                        >
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              if (task.id > 0) actions.toggleDone(task.id);
                            }}
                            aria-label={isDone ? "Mark as not done" : "Mark as done"}
                            className={cn("shrink-0 transition", isDone ? "text-emerald-500" : "text-slate-300 hover:text-emerald-500")}
                          >
                            {isDone ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                          </button>
                          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-x-3 gap-y-1">
                            <span
                              className={cn(
                                "truncate text-sm font-medium",
                                isDone ? "text-slate-400 line-through decoration-slate-300" : "text-slate-900",
                              )}
                            >
                              {task.title}
                            </span>
                            <span className="hidden items-center gap-1 md:flex">
                              {taskLabels.slice(0, 3).map((l) => (
                                <Chip key={l.id} colorKey={l.color}>
                                  {l.name}
                                </Chip>
                              ))}
                            </span>
                            {task.subtasks.length > 0 && (
                              <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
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
                          </div>
                          <span className="hidden w-24 sm:block">
                            <PriorityBadge priority={task.priority} />
                          </span>
                          <span className="hidden w-24 sm:block">
                            <DueChip due={task.dueDate} done={isDone} />
                          </span>
                          <Avatar member={assignee} size="md" />
                        </div>
                      </li>
                    );
                  })}
                </ul>
                <div className="border-t border-slate-100 px-3 py-1.5">
                  <QuickAdd onAdd={(title) => actions.create(status.id, title)} />
                </div>
              </div>
            )}
          </section>
        );
      })}
    </div>
  );
}
