"use client";

import { useState } from "react";
import { CheckCircle2, Inbox } from "lucide-react";
import { color } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { sortTasks, type TaskActions } from "@/lib/task-ops";
import type { LabelT, MemberT, StatusT, TaskT } from "@/lib/types";
import { useTerms } from "@/components/terms";
import { TaskCard } from "./task-card";
import { QuickAdd } from "./quick-add";

type Drop = { statusId: number; index: number } | null;

export function Board({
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
  const [dragId, setDragId] = useState<number | null>(null);
  const [drop, setDrop] = useState<Drop>(null);

  function computeIndex(e: React.DragEvent<HTMLElement>): number {
    const cards = Array.from(e.currentTarget.querySelectorAll<HTMLElement>("[data-card-id]")).filter(
      (el) => Number(el.dataset.cardId) !== dragId,
    );
    let index = 0;
    for (const el of cards) {
      const r = el.getBoundingClientRect();
      if (e.clientY > r.top + r.height / 2) index++;
    }
    return index;
  }

  function handleDrop(status: StatusT) {
    if (dragId == null || !drop || drop.statusId !== status.id) return;
    const full = sortTasks(allTasks.filter((t) => t.statusId === status.id && t.id !== dragId));
    const visible = full.filter((t) => visibleIds.has(t.id));
    const before = visible[drop.index];
    const at = before ? full.findIndex((t) => t.id === before.id) : full.length;
    const ids = full.map((t) => t.id);
    ids.splice(at, 0, dragId);
    actions.move(dragId, status.id, ids);
    setDragId(null);
    setDrop(null);
  }

  return (
    <div className="scroll-thin -mx-4 flex min-h-[calc(100vh-18rem)] items-start gap-4 overflow-x-auto px-4 pb-6 sm:-mx-8 sm:px-8">
      {statuses.map((status) => {
        const col = sortTasks(allTasks.filter((t) => t.statusId === status.id));
        const visible = col.filter((t) => visibleIds.has(t.id));
        const isDone = status.category === "done";
        const over = drop?.statusId === status.id;
        let n = 0;

        const line = <div key="drop" className="-my-1 h-1 rounded-full bg-indigo-500" />;

        return (
          <section
            key={status.id}
            onDragOver={(e) => {
              if (dragId == null) return;
              e.preventDefault();
              e.dataTransfer.dropEffect = "move";
              const index = computeIndex(e);
              if (!drop || drop.statusId !== status.id || drop.index !== index) setDrop({ statusId: status.id, index });
            }}
            onDragLeave={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) setDrop((d) => (d?.statusId === status.id ? null : d));
            }}
            onDrop={(e) => {
              e.preventDefault();
              handleDrop(status);
            }}
            className={cn(
              "flex w-[18rem] shrink-0 flex-col rounded-2xl border-t-[3px] bg-slate-100/80 transition-colors",
              color(status.color).topBorder,
              over && "bg-indigo-50/70 ring-2 ring-indigo-300/60",
            )}
          >
            <header className="flex items-center gap-2 px-3.5 pb-2 pt-3">
              {isDone ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              ) : (
                <span className={cn("h-2.5 w-2.5 rounded-full", color(status.color).dot)} />
              )}
              <h3 className="truncate text-sm font-semibold text-slate-800">{status.name}</h3>
              <span className="rounded-full bg-white px-2 py-0.5 text-xs font-medium text-slate-500 shadow-sm">
                {filtering ? `${visible.length}/${col.length}` : col.length}
              </span>
            </header>

            <div className="flex min-h-[3rem] flex-col gap-2.5 px-2.5 pb-2">
              {visible.map((task) => {
                const isDragged = task.id === dragId;
                const showLine = over && !isDragged && drop!.index === n;
                if (!isDragged) n++;
                return (
                  <div key={task.id} className="contents">
                    {showLine && line}
                    <TaskCard
                      task={task}
                      labels={labels}
                      members={members}
                      done={isDone}
                      dragging={isDragged}
                      onOpen={() => onOpen(task.id)}
                      onToggleDone={() => actions.toggleDone(task.id)}
                      dragProps={{
                        draggable: task.id > 0,
                        onDragStart: (e) => {
                          e.dataTransfer.effectAllowed = "move";
                          e.dataTransfer.setData("text/plain", String(task.id));
                          // Defer so the browser snapshots the card before it fades.
                          setTimeout(() => setDragId(task.id), 0);
                        },
                        onDragEnd: () => {
                          setDragId(null);
                          setDrop(null);
                        },
                      }}
                    />
                  </div>
                );
              })}
              {over && drop!.index >= n && line}
              {visible.length === 0 && !over && (
                <div className="flex flex-col items-center gap-1 rounded-xl border border-dashed border-slate-300 py-6 text-xs text-slate-400">
                  <Inbox className="h-4 w-4" />
                  {filtering && col.length > 0 ? "No matches" : `No ${terms.tasksLower}`}
                </div>
              )}
            </div>

            <div className="px-2.5 pb-2.5">
              <QuickAdd onAdd={(title) => actions.create(status.id, title)} />
            </div>
          </section>
        );
      })}
    </div>
  );
}
