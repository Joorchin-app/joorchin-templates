"use client";

import { useMemo, useOptimistic, useState, useTransition } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  CalendarDays,
  ChevronRight,
  History,
  KanbanSquare,
  List,
  Plus,
  Search,
  Settings2,
  X,
} from "lucide-react";
import {
  addSubtask as addSubtaskAction,
  createTask,
  deleteSubtask,
  deleteTask,
  moveTask,
  setSubtaskDone,
  toggleTaskDone,
  updateTask,
} from "@/app/actions";
import { color } from "@/lib/colors";
import { formatShort, todayISO } from "@/lib/dates";
import { cn, inputCls } from "@/lib/utils";
import {
  NO_FILTERS,
  applyOp,
  filtersActive,
  matchesFilters,
  type Filters,
  type Op,
  type TaskActions,
} from "@/lib/task-ops";
import type { ActivityT, LabelT, MemberT, ProjectT, StatusT, TaskT } from "@/lib/types";
import { AvatarStack, Button, PRIORITIES, ProgressBar } from "@/components/ui";
import { ActivityFeed } from "@/components/activity-feed";
import { PROJECT_STATUS } from "@/components/project-card";
import { useTerms } from "@/components/terms";
import { Board } from "./board";
import { ListView } from "./list-view";
import { CalendarView } from "./calendar-view";
import { TaskDrawer } from "./task-drawer";
import { ProjectSettings } from "./project-settings";
import { NewTaskModal } from "./new-task-modal";

type View = "board" | "list" | "calendar" | "activity";

const VIEWS: { key: View; label: string; icon: typeof List }[] = [
  { key: "board", label: "Board", icon: KanbanSquare },
  { key: "list", label: "List", icon: List },
  { key: "calendar", label: "Calendar", icon: CalendarDays },
  { key: "activity", label: "Activity", icon: History },
];

export function ProjectView({
  project,
  statuses,
  labels,
  tasks: serverTasks,
  members,
  activity,
}: {
  project: ProjectT;
  statuses: StatusT[];
  labels: LabelT[];
  tasks: TaskT[];
  members: MemberT[];
  activity: ActivityT[];
}) {
  const terms = useTerms();
  const searchParams = useSearchParams();
  const [view, setView] = useState<View>("board");
  const [filters, setFilters] = useState<Filters>(NO_FILTERS);
  const [showSettings, setShowSettings] = useState(false);
  const [newTask, setNewTask] = useState<{ due?: string } | null>(null);
  const [, startTransition] = useTransition();
  const [tasks, applyOptimistic] = useOptimistic(serverTasks, applyOp);

  // Selected task is driven by the `?task=` param (deep links, search, dashboard) but also local state for instant feedback.
  const taskParam = Number(searchParams.get("task")) || null;
  const [selectedId, setSelectedId] = useState<number | null>(taskParam);
  const [prevParam, setPrevParam] = useState<number | null>(taskParam);
  if (taskParam !== prevParam) {
    setPrevParam(taskParam);
    setSelectedId(taskParam);
  }

  function openTask(id: number | null) {
    if (id !== null && id < 0) return;
    setSelectedId(id);
    const url = id ? `${window.location.pathname}?task=${id}` : window.location.pathname;
    window.history.replaceState(null, "", url);
  }

  const statusById = useMemo(() => new Map(statuses.map((s) => [s.id, s])), [statuses]);

  const run = (op: Op | null, fn: () => Promise<unknown>) =>
    startTransition(async () => {
      if (op) applyOptimistic(op);
      await fn();
    });

  const actions: TaskActions = {
    patch(id, patch) {
      if (id < 0) return;
      let position: number | undefined;
      let completedAt: string | null | undefined;
      if (patch.statusId !== undefined) {
        position = 1e9;
        completedAt = statusById.get(patch.statusId)?.category === "done" ? new Date().toISOString() : null;
      }
      run({ type: "patch", id, patch, position, completedAt }, () => updateTask(id, patch));
    },
    move(id, statusId, orderedIds) {
      const completedAt = statusById.get(statusId)?.category === "done" ? new Date().toISOString() : null;
      run({ type: "move", id, statusId, orderedIds, completedAt }, () => moveTask(id, statusId, orderedIds));
    },
    toggleDone(id) {
      const task = tasks.find((t) => t.id === id);
      if (!task || id < 0) return;
      const current = statusById.get(task.statusId);
      const target =
        current?.category === "done"
          ? (statuses.find((s) => s.category === "todo") ?? statuses.find((s) => s.category !== "done") ?? statuses[0])
          : ([...statuses].reverse().find((s) => s.category === "done") ?? statuses[statuses.length - 1]);
      if (!target || target.id === task.statusId) return;
      run(
        {
          type: "patch",
          id,
          patch: { statusId: target.id },
          position: 1e9,
          completedAt: target.category === "done" ? new Date().toISOString() : null,
        },
        () => toggleTaskDone(id),
      );
    },
    create(statusId, title, opts) {
      const col = tasks.filter((t) => t.statusId === statusId);
      const temp: TaskT = {
        id: -Date.now(),
        projectId: project.id,
        statusId,
        title,
        description: null,
        priority: opts?.priority ?? "medium",
        assigneeId: opts?.assigneeId ?? null,
        startDate: null,
        dueDate: opts?.dueDate ?? null,
        position: col.length ? Math.max(...col.map((t) => t.position)) + 1 : 0,
        createdAt: new Date().toISOString(),
        completedAt: null,
        labelIds: [],
        subtasks: [],
        commentCount: 0,
      };
      run({ type: "add", task: temp }, () => createTask(project.id, statusId, title, opts));
    },
    remove(id) {
      if (id < 0) return;
      run({ type: "remove", id }, () => deleteTask(id));
    },
    addSubtask(taskId, title) {
      const task = tasks.find((t) => t.id === taskId);
      run(
        { type: "subAdd", taskId, sub: { id: -Date.now(), taskId, title, done: false, position: task?.subtasks.length ?? 0 } },
        () => addSubtaskAction(taskId, title),
      );
    },
    toggleSubtask(taskId, subId, done) {
      if (subId < 0) return;
      run({ type: "subToggle", taskId, subId, done }, () => setSubtaskDone(subId, done));
    },
    removeSubtask(taskId, subId) {
      if (subId < 0) return;
      run({ type: "subRemove", taskId, subId }, () => deleteSubtask(subId));
    },
  };

  /* ---------------------------- derived data --------------------------- */

  const visibleIds = useMemo(() => new Set(tasks.filter((t) => matchesFilters(t, filters)).map((t) => t.id)), [tasks, filters]);
  const filtering = filtersActive(filters);
  const doneIds = tasks.filter((t) => statusById.get(t.statusId)?.category === "done");
  const today = todayISO();
  const overdue = tasks.filter(
    (t) => t.dueDate && t.dueDate < today && statusById.get(t.statusId)?.category !== "done",
  ).length;
  const people = members.filter((m) => tasks.some((t) => t.assigneeId === m.id));
  const taskCounts = useMemo(() => {
    const c: Record<number, number> = {};
    for (const t of serverTasks) c[t.statusId] = (c[t.statusId] ?? 0) + 1;
    return c;
  }, [serverTasks]);
  const selected = selectedId ? tasks.find((t) => t.id === selectedId) : undefined;
  const st = PROJECT_STATUS[project.status];
  const firstStatus = statuses[0];

  return (
    <div className="mx-auto w-full max-w-[1700px] px-4 py-5 sm:px-8 sm:py-6">
      {/* Breadcrumb */}
      <nav className="mb-3 flex items-center gap-1 text-sm text-slate-500">
        <Link href="/projects" className="hover:text-slate-800">
          {terms.projects}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="truncate text-slate-700">{project.name}</span>
      </nav>

      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-3.5">
          <div className={cn("flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl", color(project.color).soft)}>
            {project.icon}
          </div>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="truncate text-2xl font-semibold tracking-tight text-slate-900">{project.name}</h1>
              {project.status !== "active" && (
                <span className={cn("rounded-md px-1.5 py-0.5 text-xs font-medium ring-1 ring-inset", st.cls)}>{st.label}</span>
              )}
            </div>
            {project.description && <p className="mt-1 max-w-2xl text-sm text-slate-500">{project.description}</p>}
          </div>
        </div>
        <div className="flex items-center gap-3">
          <AvatarStack people={people} max={5} />
          <Button variant="secondary" onClick={() => setShowSettings(true)}>
            <Settings2 className="h-4 w-4" /> <span className="hidden sm:inline">Settings</span>
          </Button>
          <Button variant="primary" onClick={() => setNewTask({})}>
            <Plus className="h-4 w-4" /> New {terms.taskLower}
          </Button>
        </div>
      </div>

      {/* Progress strip */}
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
        <div className="flex items-center gap-3">
          <span className="block w-40 shrink-0">
            <ProgressBar value={doneIds.length} total={tasks.length} colorKey={project.color} />
          </span>
          <span className="whitespace-nowrap">
            <strong className="tnum font-semibold text-slate-900">{doneIds.length}</strong>
            <span className="tnum"> of {tasks.length}</span> {terms.tasksLower} done
          </span>
        </div>
        {overdue > 0 && (
          <span className="rounded-md bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">{overdue} overdue</span>
        )}
        {project.dueDate && (
          <span className="inline-flex items-center gap-1.5 text-slate-500">
            <CalendarDays className="h-4 w-4" /> Target {formatShort(project.dueDate)}
          </span>
        )}
      </div>

      {/* Toolbar */}
      <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-3">
        <div className="flex shrink-0 gap-1 rounded-xl bg-slate-100 p-1">
          {VIEWS.map((v) => (
            <button
              key={v.key}
              onClick={() => setView(v.key)}
              className={cn(
                "flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition",
                view === v.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800",
              )}
            >
              <v.icon className="h-4 w-4" />
              <span className="hidden sm:inline">{v.label}</span>
            </button>
          ))}
        </div>

        {view !== "activity" && (
          <div className="flex shrink-0 flex-nowrap items-center gap-2">
            <div className="relative w-44">
              <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                value={filters.q}
                onChange={(e) => setFilters((f) => ({ ...f, q: e.target.value }))}
                placeholder={`Filter ${terms.tasksLower}…`}
                className={cn(inputCls, "h-9 pl-8")}
              />
            </div>
            <select
              value={String(filters.assignee)}
              onChange={(e) => {
                const v = e.target.value;
                setFilters((f) => ({ ...f, assignee: v === "all" || v === "none" ? v : Number(v) }));
              }}
              className={cn(inputCls, "h-9 max-w-32 py-0")}
              aria-label="Filter by assignee"
            >
              <option value="all">Everyone</option>
              <option value="none">Unassigned</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
            <select
              value={filters.priority}
              onChange={(e) => setFilters((f) => ({ ...f, priority: e.target.value as Filters["priority"] }))}
              className={cn(inputCls, "h-9 max-w-32 py-0")}
              aria-label="Filter by priority"
            >
              <option value="all">Any priority</option>
              {PRIORITIES.map((p) => (
                <option key={p.key} value={p.key}>
                  {p.label}
                </option>
              ))}
            </select>
            {labels.length > 0 && (
              <select
                value={String(filters.label)}
                onChange={(e) => setFilters((f) => ({ ...f, label: e.target.value === "all" ? "all" : Number(e.target.value) }))}
                className={cn(inputCls, "h-9 max-w-32 py-0")}
                aria-label="Filter by label"
              >
                <option value="all">Any label</option>
                {labels.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name}
                  </option>
                ))}
              </select>
            )}
            {filtering && (
              <Button size="sm" variant="ghost" onClick={() => setFilters(NO_FILTERS)}>
                <X className="h-3.5 w-3.5" /> Clear
              </Button>
            )}
          </div>
        )}
      </div>

      {/* Views */}
      <div className="mt-5">
        {view === "board" && (
          <Board
            statuses={statuses}
            allTasks={tasks}
            visibleIds={visibleIds}
            labels={labels}
            members={members}
            actions={actions}
            onOpen={openTask}
            filtering={filtering}
          />
        )}
        {view === "list" && (
          <ListView
            statuses={statuses}
            allTasks={tasks}
            visibleIds={visibleIds}
            labels={labels}
            members={members}
            actions={actions}
            onOpen={openTask}
            filtering={filtering}
          />
        )}
        {view === "calendar" && (
          <CalendarView
            statuses={statuses}
            allTasks={tasks}
            visibleIds={visibleIds}
            onOpen={openTask}
            onNew={(date) => setNewTask({ due: date })}
          />
        )}
        {view === "activity" && (
          <div className="max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <ActivityFeed items={activity} members={members} showProject={false} empty="Nothing has happened yet." />
          </div>
        )}
      </div>

      {selected && (
        <TaskDrawer
          key={selected.id}
          task={selected}
          statuses={statuses}
          labels={labels}
          members={members}
          actions={actions}
          onClose={() => openTask(null)}
        />
      )}

      {showSettings && (
        <ProjectSettings
          project={project}
          statuses={statuses}
          labels={labels}
          members={members}
          taskCounts={taskCounts}
          onClose={() => setShowSettings(false)}
        />
      )}

      {newTask && firstStatus && (
        <NewTaskModal
          statuses={statuses}
          members={members}
          defaultStatusId={(statuses.find((s) => s.category !== "done") ?? firstStatus).id}
          defaultDue={newTask.due}
          onCreate={(statusId, title, opts) => actions.create(statusId, title, opts)}
          onClose={() => setNewTask(null)}
        />
      )}
    </div>
  );
}
