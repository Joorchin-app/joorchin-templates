import type { Category, Priority, SubtaskT, TaskT } from "./types";

/** Optimistic operations applied instantly in the UI while the server action runs. */
export type TaskPatch = Partial<{
  title: string;
  description: string | null;
  priority: Priority;
  assigneeId: number | null;
  startDate: string | null;
  dueDate: string | null;
  statusId: number;
  labelIds: number[];
}>;

export type Op =
  | { type: "add"; task: TaskT }
  | { type: "patch"; id: number; patch: TaskPatch; position?: number; completedAt?: string | null }
  | { type: "move"; id: number; statusId: number; orderedIds: number[]; completedAt: string | null }
  | { type: "remove"; id: number }
  | { type: "subAdd"; taskId: number; sub: SubtaskT }
  | { type: "subToggle"; taskId: number; subId: number; done: boolean }
  | { type: "subRemove"; taskId: number; subId: number };

export function applyOp(tasks: TaskT[], op: Op): TaskT[] {
  switch (op.type) {
    case "add":
      return [...tasks, op.task];
    case "remove":
      return tasks.filter((t) => t.id !== op.id);
    case "patch":
      return tasks.map((t) =>
        t.id === op.id
          ? {
              ...t,
              ...op.patch,
              ...(op.position !== undefined ? { position: op.position } : {}),
              ...(op.completedAt !== undefined ? { completedAt: op.completedAt } : {}),
            }
          : t,
      );
    case "move":
      return tasks.map((t) => {
        const idx = op.orderedIds.indexOf(t.id);
        if (t.id === op.id) return { ...t, statusId: op.statusId, position: idx, completedAt: op.completedAt };
        return idx >= 0 ? { ...t, position: idx } : t;
      });
    case "subAdd":
      return tasks.map((t) => (t.id === op.taskId ? { ...t, subtasks: [...t.subtasks, op.sub] } : t));
    case "subToggle":
      return tasks.map((t) =>
        t.id === op.taskId
          ? { ...t, subtasks: t.subtasks.map((s) => (s.id === op.subId ? { ...s, done: op.done } : s)) }
          : t,
      );
    case "subRemove":
      return tasks.map((t) =>
        t.id === op.taskId ? { ...t, subtasks: t.subtasks.filter((s) => s.id !== op.subId) } : t,
      );
  }
}

export type TaskActions = {
  patch: (id: number, patch: TaskPatch) => void;
  move: (id: number, statusId: number, orderedIds: number[]) => void;
  toggleDone: (id: number) => void;
  create: (statusId: number, title: string, opts?: { dueDate?: string | null; assigneeId?: number | null; priority?: Priority }) => void;
  remove: (id: number) => void;
  addSubtask: (taskId: number, title: string) => void;
  toggleSubtask: (taskId: number, subId: number, done: boolean) => void;
  removeSubtask: (taskId: number, subId: number) => void;
};

export function sortTasks(list: TaskT[]): TaskT[] {
  return [...list].sort((a, b) => a.position - b.position || a.id - b.id);
}

export function isDoneCategory(c: Category | undefined) {
  return c === "done";
}

export type Filters = {
  q: string;
  assignee: "all" | "none" | number;
  priority: "all" | Priority;
  label: "all" | number;
};

export const NO_FILTERS: Filters = { q: "", assignee: "all", priority: "all", label: "all" };

export function filtersActive(f: Filters) {
  return !!f.q.trim() || f.assignee !== "all" || f.priority !== "all" || f.label !== "all";
}

export function matchesFilters(t: TaskT, f: Filters): boolean {
  if (f.q.trim() && !t.title.toLowerCase().includes(f.q.trim().toLowerCase())) return false;
  if (f.assignee === "none" && t.assigneeId !== null) return false;
  if (typeof f.assignee === "number" && t.assigneeId !== f.assignee) return false;
  if (f.priority !== "all" && t.priority !== f.priority) return false;
  if (f.label !== "all" && !t.labelIds.includes(f.label)) return false;
  return true;
}
