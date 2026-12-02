"use client";

import { useMemo, useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import { CheckCircle2, Circle, ListChecks, Search } from "lucide-react";
import { toggleTaskDone } from "@/app/actions";
import { addDays, todayISO } from "@/lib/dates";
import { cn, inputCls } from "@/lib/utils";
import type { CrossTask, MemberT } from "@/lib/types";
import { Avatar, Chip, EmptyState, PriorityIcon } from "@/components/ui";
import { useTerms } from "@/components/terms";
import { DueChip } from "../projects/[id]/task-card";

type Scope = "open" | "done" | "all";
type Group = "due" | "project";

export function TasksView({
  tasks: serverTasks,
  members,
  meId,
  projects,
}: {
  tasks: CrossTask[];
  members: MemberT[];
  meId: number | null;
  projects: { id: number; name: string }[];
}) {
  const terms = useTerms();
  const [, start] = useTransition();
  const [tasks, toggleOptimistic] = useOptimistic(serverTasks, (list, id: number) =>
    list.map((t) => (t.id === id ? { ...t, category: t.category === "done" ? ("active" as const) : ("done" as const) } : t)),
  );
  const [scope, setScope] = useState<Scope>("open");
  const [group, setGroup] = useState<Group>("due");
  const [assignee, setAssignee] = useState<string>("all");
  const [project, setProject] = useState<string>("all");
  const [q, setQ] = useState("");

  const filtered = useMemo(
    () =>
      tasks.filter((t) => {
        if (scope === "open" && t.category === "done") return false;
        if (scope === "done" && t.category !== "done") return false;
        if (assignee === "none" && t.assigneeId !== null) return false;
        if (assignee !== "all" && assignee !== "none" && t.assigneeId !== Number(assignee)) return false;
        if (project !== "all" && t.projectId !== Number(project)) return false;
        if (q.trim() && !t.title.toLowerCase().includes(q.trim().toLowerCase())) return false;
        return true;
      }),
    [tasks, scope, assignee, project, q],
  );

  const groups = useMemo(() => {
    const today = todayISO();
    const week = addDays(today, 7);
    const out: { key: string; title: string; tone?: string; items: CrossTask[] }[] = [];
    if (group === "project") {
      for (const p of projects) {
        const items = filtered.filter((t) => t.projectId === p.id);
        if (items.length) out.push({ key: `p${p.id}`, title: p.name, items });
      }
      return out;
    }
    const buckets: { key: string; title: string; tone?: string; test: (t: CrossTask) => boolean }[] = [
      { key: "overdue", title: "Overdue", tone: "text-red-600", test: (t) => t.category !== "done" && !!t.dueDate && t.dueDate < today },
      { key: "today", title: "Today", tone: "text-amber-600", test: (t) => t.category !== "done" && t.dueDate === today },
      { key: "week", title: "Next 7 days", test: (t) => t.category !== "done" && !!t.dueDate && t.dueDate > today && t.dueDate <= week },
      { key: "later", title: "Later", test: (t) => t.category !== "done" && !!t.dueDate && t.dueDate > week },
      { key: "none", title: "No due date", test: (t) => t.category !== "done" && !t.dueDate },
      { key: "done", title: "Completed", tone: "text-emerald-600", test: (t) => t.category === "done" },
    ];
    for (const b of buckets) {
      const items = filtered.filter(b.test);
      if (items.length) out.push({ key: b.key, title: b.title, tone: b.tone, items });
    }
    return out;
  }, [filtered, group, projects]);

  const select = cn(inputCls, "h-9 max-w-44 py-0");

  return (
    <>
      <div className="mb-5 flex flex-wrap items-center gap-2">
        <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
          {(["open", "done", "all"] as Scope[]).map((s) => (
            <button
              key={s}
              onClick={() => setScope(s)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-sm font-medium capitalize transition",
                scope === s ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800",
              )}
            >
              {s === "done" ? "Completed" : s}
            </button>
          ))}
        </div>
        <div className="relative w-48">
          <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…" className={cn(inputCls, "h-9 pl-8")} />
        </div>
        <select value={assignee} onChange={(e) => setAssignee(e.target.value)} className={select} aria-label="Filter by assignee">
          <option value="all">Everyone</option>
          {meId && <option value={meId}>Assigned to me</option>}
          <option value="none">Unassigned</option>
          {members
            .filter((m) => m.id !== meId)
            .map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
        </select>
        <select value={project} onChange={(e) => setProject(e.target.value)} className={select} aria-label={`Filter by ${terms.projectLower}`}>
          <option value="all">All {terms.projectsLower}</option>
          {projects.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
        <select value={group} onChange={(e) => setGroup(e.target.value as Group)} className={cn(select, "ml-auto")} aria-label="Group by">
          <option value="due">Group by due date</option>
          <option value="project">Group by {terms.projectLower}</option>
        </select>
      </div>

      {groups.length === 0 ? (
        <EmptyState
          icon={<ListChecks className="h-5 w-5" />}
          title={`No ${terms.tasksLower} match`}
          description="Try changing the filters above, or add work from inside a project."
        />
      ) : (
        <div className="space-y-5">
          {groups.map((g) => (
            <section key={g.key} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <h2 className={cn("flex items-center gap-2 border-b border-slate-100 bg-slate-50/70 px-4 py-2.5 text-sm font-semibold", g.tone ?? "text-slate-800")}>
                {g.title}
                <span className="text-xs font-normal text-slate-400">{g.items.length}</span>
              </h2>
              <ul className="divide-y divide-slate-100">
                {g.items.map((t) => {
                  const done = t.category === "done";
                  const assigned = members.find((m) => m.id === t.assigneeId) ?? null;
                  return (
                    <li key={t.id} className="flex items-center gap-3 px-4 py-2.5 transition hover:bg-slate-50">
                      <button
                        onClick={() =>
                          start(async () => {
                            toggleOptimistic(t.id);
                            await toggleTaskDone(t.id);
                          })
                        }
                        aria-label={done ? "Mark as not done" : "Mark as done"}
                        className={cn("shrink-0 transition", done ? "text-emerald-500" : "text-slate-300 hover:text-emerald-500")}
                      >
                        {done ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
                      </button>
                      <Link href={`/projects/${t.projectId}?task=${t.id}`} className="flex min-w-0 flex-1 items-center gap-3">
                        <div className="min-w-0 flex-1">
                          <p className={cn("truncate text-sm font-medium", done ? "text-slate-400 line-through" : "text-slate-900")}>{t.title}</p>
                          <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                            <span>{t.projectIcon}</span>
                            <span className="truncate">{t.projectName}</span>
                          </p>
                        </div>
                        <span className="hidden md:block">
                          <Chip colorKey={t.statusColor}>{t.statusName}</Chip>
                        </span>
                        <PriorityIcon priority={t.priority} className="hidden h-4 w-4 sm:block" />
                        <span className="hidden w-24 sm:block">
                          <DueChip due={t.dueDate} done={done} />
                        </span>
                      </Link>
                      <Avatar member={assigned} size="md" />
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </div>
      )}
    </>
  );
}
