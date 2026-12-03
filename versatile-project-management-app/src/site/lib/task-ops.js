function applyOp(tasks, op) {
  switch (op.type) {
    case "add":
      return [...tasks, op.task];
    case "remove":
      return tasks.filter((t) => t.id !== op.id);
    case "patch":
      return tasks.map(
        (t) => t.id === op.id ? {
          ...t,
          ...op.patch,
          ...op.position !== void 0 ? { position: op.position } : {},
          ...op.completedAt !== void 0 ? { completedAt: op.completedAt } : {}
        } : t
      );
    case "move":
      return tasks.map((t) => {
        const idx = op.orderedIds.indexOf(t.id);
        if (t.id === op.id) return { ...t, statusId: op.statusId, position: idx, completedAt: op.completedAt };
        return idx >= 0 ? { ...t, position: idx } : t;
      });
    case "subAdd":
      return tasks.map((t) => t.id === op.taskId ? { ...t, subtasks: [...t.subtasks, op.sub] } : t);
    case "subToggle":
      return tasks.map(
        (t) => t.id === op.taskId ? { ...t, subtasks: t.subtasks.map((s) => s.id === op.subId ? { ...s, done: op.done } : s) } : t
      );
    case "subRemove":
      return tasks.map(
        (t) => t.id === op.taskId ? { ...t, subtasks: t.subtasks.filter((s) => s.id !== op.subId) } : t
      );
  }
}
function sortTasks(list) {
  return [...list].sort((a, b) => a.position - b.position || a.id - b.id);
}
function isDoneCategory(c) {
  return c === "done";
}
const NO_FILTERS = { q: "", assignee: "all", priority: "all", label: "all" };
function filtersActive(f) {
  return !!f.q.trim() || f.assignee !== "all" || f.priority !== "all" || f.label !== "all";
}
function matchesFilters(t, f) {
  if (f.q.trim() && !t.title.toLowerCase().includes(f.q.trim().toLowerCase())) return false;
  if (f.assignee === "none" && t.assigneeId !== null) return false;
  if (typeof f.assignee === "number" && t.assigneeId !== f.assignee) return false;
  if (f.priority !== "all" && t.priority !== f.priority) return false;
  if (f.label !== "all" && !t.labelIds.includes(f.label)) return false;
  return true;
}
export {
  NO_FILTERS,
  applyOp,
  filtersActive,
  isDoneCategory,
  matchesFilters,
  sortTasks
};
