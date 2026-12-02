import { addDays, todayISO } from "./dates";
import { getTemplate, SAMPLE_TEAM } from "./templates";
import type {
  ActivityT,
  Category,
  CommentT,
  CrossTask,
  LabelT,
  MemberT,
  Priority,
  ProjectStatus,
  ProjectSummary,
  ProjectT,
  StatusT,
  SubtaskT,
  TaskT,
  Terms,
  WorkspaceT,
} from "./types";

/**
 * In-memory demo data.
 *
 * Enabled with DATA_SOURCE=mock (see .env) so the whole product can be browsed
 * without PostgreSQL. Everything below mirrors the shapes produced by
 * src/lib/queries.ts, and the mutations mirror src/app/actions.ts.
 */
export function isMock(): boolean {
  // Mock is the default so the product is browsable without a database.
  // Set DATA_SOURCE=db to read and write PostgreSQL instead.
  return process.env.DATA_SOURCE !== "db";
}

type Store = {
  workspace: WorkspaceT | null;
  members: MemberT[];
  projects: ProjectT[];
  statuses: StatusT[];
  labels: LabelT[];
  tasks: TaskT[];
  comments: CommentT[];
  activity: ActivityT[];
  seq: number;
};

let store: Store | null = null;

function nextId(): number {
  return (store!.seq += 1);
}

function now(offsetDays = 0): string {
  return new Date(Date.now() + offsetDays * 86400000).toISOString();
}

/* --------------------------------- seed --------------------------------- */

type ProjectSpec = {
  name: string;
  description: string;
  template: string;
  icon: string;
  color: string;
  start: number; // days from today
  due: number;
  status: ProjectStatus;
};

const SPECS: ProjectSpec[] = [
  {
    name: "Website relaunch",
    description: "Rebuild the marketing site, migrate the CMS and ship a new pricing page.",
    template: "software",
    icon: "🚀",
    color: "violet",
    start: -24,
    due: 14,
    status: "active",
  },
  {
    name: "Spring product launch",
    description: "Campaign for the March release across email, social and paid.",
    template: "marketing",
    icon: "📣",
    color: "pink",
    start: -12,
    due: 6,
    status: "active",
  },
  {
    name: "Maple Street renovation",
    description: "Two-storey extension: permits, framing, rough-in and final inspection.",
    template: "construction",
    icon: "🏗️",
    color: "orange",
    start: -41,
    due: 34,
    status: "active",
  },
  {
    name: "Acme rebrand",
    description: "Identity refresh, logo system and brand guidelines for Acme Co.",
    template: "client",
    icon: "🤝",
    color: "teal",
    start: -8,
    due: 21,
    status: "active",
  },
  {
    name: "Annual customer summit",
    description: "300-attendee event: venue, speakers, catering and promotion.",
    template: "events",
    icon: "🎉",
    color: "pink",
    start: -5,
    due: 52,
    status: "on_hold",
  },
  {
    name: "Q3 sales pipeline",
    description: "Deals worked to close this quarter.",
    template: "sales",
    icon: "📈",
    color: "green",
    start: -70,
    due: -2,
    status: "completed",
  },
];

const BODIES = [
  "Looping in the client for sign-off — they asked for one round of revisions.",
  "Vendor confirmed for Thursday. I'll be on site from 8am.",
  "Moved this up: it blocks two other items downstream.",
  "Draft is ready in the shared folder, review when you get a chance.",
];

function seed(): Store {
  store = {
    workspace: null,
    members: [],
    projects: [],
    statuses: [],
    labels: [],
    tasks: [],
    comments: [],
    activity: [],
    seq: 0,
  };

  const owner: MemberT = {
    id: nextId(),
    name: "Alex Morgan",
    email: "alex@brightpath.co",
    title: "Founder",
    color: "indigo",
  };
  const team: MemberT[] = SAMPLE_TEAM.map((m) => ({
    id: nextId(),
    name: m.name,
    email: m.email,
    title: m.title,
    color: m.color,
  }));
  store.members = [owner, ...team];
  const teamIds = store.members.map((m) => m.id);

  const terms: Terms = {
    project: "Project",
    projects: "Projects",
    task: "Task",
    tasks: "Tasks",
  };
  store.workspace = {
    id: nextId(),
    name: "Brightpath Studio",
    industry: "agency",
    terms,
    ownerId: owner.id,
  };

  for (const spec of SPECS) {
    const tpl = getTemplate(spec.template);
    const project: ProjectT = {
      id: nextId(),
      name: spec.name,
      description: spec.description,
      color: spec.color,
      icon: spec.icon,
      status: spec.status,
      template: tpl.key,
      startDate: addDays(todayISO(), spec.start),
      dueDate: addDays(todayISO(), spec.due),
      ownerId: owner.id,
    };
    store.projects.push(project);

    const statusIds = tpl.statuses.map((s, i) => {
      const row: StatusT = {
        id: nextId(),
        projectId: project.id,
        name: s.name,
        color: s.color,
        category: s.category,
        position: i,
      };
      store!.statuses.push(row);
      return row.id;
    });
    const labelIds = tpl.labels.map((l) => {
      const row: LabelT = { id: nextId(), projectId: project.id, name: l.name, color: l.color };
      store!.labels.push(row);
      return row.id;
    });

    const perStatus = new Map<number, number>();
    tpl.tasks.forEach((t, i) => {
      const position = perStatus.get(t.status) ?? 0;
      perStatus.set(t.status, position + 1);
      const isDone = tpl.statuses[t.status].category === "done";
      const task: TaskT = {
        id: nextId(),
        projectId: project.id,
        statusId: statusIds[t.status],
        title: t.title,
        description: t.description ?? null,
        priority: t.priority ?? "medium",
        assigneeId: t.assignee != null ? teamIds[t.assignee % teamIds.length] : null,
        startDate: null,
        dueDate: t.due != null ? addDays(todayISO(), t.due) : null,
        position,
        createdAt: now(-(30 - i)),
        completedAt: isDone ? now(-(i + 2)) : null,
        labelIds: t.label != null && labelIds[t.label] != null ? [labelIds[t.label]] : [],
        subtasks: [],
        commentCount: 0,
      };
      task.subtasks = (t.subtasks ?? []).map((title, j): SubtaskT => ({
        id: nextId(),
        taskId: task.id,
        title,
        done: isDone || j === 0,
        position: j,
      }));
      store!.tasks.push(task);

      // A few tasks carry conversation so the drawer has something to show.
      if (i % 3 === 1) {
        const body = BODIES[i % BODIES.length];
        const comment: CommentT = {
          id: nextId(),
          taskId: task.id,
          authorId: teamIds[i % teamIds.length],
          body,
          createdAt: now(-(i % 5)),
        };
        store!.comments.push(comment);
        task.commentCount = 1;
      }
    });

    store.activity.push(
      {
        id: nextId(),
        projectId: project.id,
        projectName: project.name,
        projectIcon: project.icon,
        taskId: null,
        actorId: owner.id,
        message: `created "${project.name}"`,
        createdAt: now(spec.start),
      },
      {
        id: nextId(),
        projectId: project.id,
        projectName: project.name,
        projectIcon: project.icon,
        taskId: null,
        actorId: teamIds[1 % teamIds.length],
        message: `added the first ${tpl.tasks.length} ${tpl.tasks.length === 1 ? "task" : "tasks"} to the board`,
        createdAt: now(spec.start + 1),
      },
      {
        id: nextId(),
        projectId: project.id,
        projectName: project.name,
        projectIcon: project.icon,
        taskId: null,
        actorId: teamIds[2 % teamIds.length],
        message: `moved "Set up CI pipeline" to Shipped`,
        createdAt: now(-1),
      },
    );
  }

  return store;
}

function s(): Store {
  if (!store) seed();
  return store!;
}

/* -------------------------------- queries -------------------------------- */

export function mockWorkspace(): WorkspaceT | null {
  return s().workspace;
}

export function mockMembers(): MemberT[] {
  return [...s().members];
}

export function mockProjectSummaries(): ProjectSummary[] {
  const st = s();
  const today = todayISO();
  return [...st.projects]
    .sort((a, b) => b.id - a.id)
    .map((p) => {
      const rows = st.tasks.filter((t) => t.projectId === p.id);
      const doneIds = new Set(st.statuses.filter((x) => x.projectId === p.id && x.category === "done").map((x) => x.id));
      const memberIds = new Set<number>();
      let done = 0;
      let overdue = 0;
      for (const t of rows) {
        if (t.assigneeId) memberIds.add(t.assigneeId);
        if (doneIds.has(t.statusId)) done++;
        else if (t.dueDate && t.dueDate < today) overdue++;
      }
      return {
        ...p,
        total: rows.length,
        done,
        overdue,
        memberIds: [...memberIds],
      };
    });
}

export function mockProjectData(id: number) {
  const st = s();
  const project = st.projects.find((p) => p.id === id);
  if (!project) return null;
  return {
    project,
    statuses: st.statuses
      .filter((x) => x.projectId === id)
      .sort((a, b) => a.position - b.position || a.id - b.id),
    labels: st.labels.filter((x) => x.projectId === id),
    tasks: st.tasks.filter((t) => t.projectId === id),
  };
}

export function mockCrossTasks(): CrossTask[] {
  const st = s();
  return st.tasks
    .filter((t) => {
      const p = st.projects.find((x) => x.id === t.projectId);
      return p && p.status !== "archived";
    })
    .map((t) => {
      const p = st.projects.find((x) => x.id === t.projectId)!;
      const status = st.statuses.find((x) => x.id === t.statusId)!;
      return {
        id: t.id,
        title: t.title,
        priority: t.priority,
        dueDate: t.dueDate,
        assigneeId: t.assigneeId,
        projectId: p.id,
        projectName: p.name,
        projectColor: p.color,
        projectIcon: p.icon,
        statusName: status.name,
        statusColor: status.color,
        category: status.category,
        completedAt: t.completedAt,
      };
    })
    .sort((a, b) => (a.dueDate ?? "9999") < (b.dueDate ?? "9999") ? -1 : 1);
}

export function mockActivity(limit = 12, projectId?: number): ActivityT[] {
  const st = s();
  return st.activity
    .filter((a) => (projectId ? a.projectId === projectId : true))
    .map((a) => {
      const p = st.projects.find((x) => x.id === a.projectId);
      return { ...a, projectName: p?.name, projectIcon: p?.icon };
    })
    .sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1))
    .slice(0, limit);
}

export function mockComments(taskId: number): CommentT[] {
  return s()
    .comments.filter((c) => c.taskId === taskId)
    .sort((a, b) => (a.createdAt > b.createdAt ? 1 : -1));
}

export function mockTaskActivity(taskId: number): ActivityT[] {
  return mockActivity(30).filter((a) => a.taskId === taskId);
}

export function mockMemberStats(): Record<number, { open: number; overdue: number; done: number }> {
  const st = s();
  const today = todayISO();
  const out: Record<number, { open: number; overdue: number; done: number }> = {};
  for (const m of st.members) out[m.id] = { open: 0, overdue: 0, done: 0 };
  for (const t of st.tasks) {
    if (!t.assigneeId || !out[t.assigneeId]) continue;
    const status = st.statuses.find((x) => x.id === t.statusId);
    const bucket = out[t.assigneeId];
    if (status?.category === "done") bucket.done++;
    else {
      bucket.open++;
      if (t.dueDate && t.dueDate < today) bucket.overdue++;
    }
  }
  return out;
}

export function mockSearch(q: string) {
  const term = q.trim().toLowerCase();
  if (!term) return { projects: [], tasks: [] };
  const st = s();
  return {
    projects: st.projects
      .filter((p) => (p.name + " " + (p.description ?? "")).toLowerCase().includes(term))
      .slice(0, 5)
      .map((p) => ({ id: p.id, name: p.name, icon: p.icon, color: p.color })),
    tasks: st.tasks
      .filter((t) => t.title.toLowerCase().includes(term))
      .slice(0, 8)
      .map((t) => {
        const p = st.projects.find((x) => x.id === t.projectId)!;
        return { id: t.id, title: t.title, projectId: p.id, projectName: p.name, projectColor: p.color };
      }),
  };
}

/* -------------------------------- helpers -------------------------------- */

function statusOf(id: number): StatusT | undefined {
  return s().statuses.find((x) => x.id === id);
}

function taskOf(id: number): TaskT | undefined {
  return s().tasks.find((x) => x.id === id);
}

function log(projectId: number, taskId: number | null, message: string, actorId?: number | null) {
  const st = s();
  const p = st.projects.find((x) => x.id === projectId);
  st.activity.push({
    id: nextId(),
    projectId,
    projectName: p?.name,
    projectIcon: p?.icon,
    taskId,
    actorId: actorId ?? st.workspace?.ownerId ?? null,
    message,
    createdAt: new Date().toISOString(),
  });
}

function syncDone(task: TaskT, status: StatusT) {
  if (status.category === "done" && !task.completedAt) task.completedAt = new Date().toISOString();
  if (status.category !== "done") task.completedAt = null;
}

function sortColumn(projectId: number, statusId: number): TaskT[] {
  return s()
    .tasks.filter((t) => t.projectId === projectId && t.statusId === statusId)
    .sort((a, b) => a.position - b.position || a.id - b.id);
}

/* ------------------------------- mutations ------------------------------- */

export async function mockCompleteOnboarding(input: {
  workspaceName: string;
  memberName: string;
  industry: string;
  sample: boolean;
}): Promise<{ path: string } | { error: string }> {
  const st = s();
  if (!st.workspace) {
    // Rebuild a fresh demo workspace after a reset.
    store = null;
    seed();
  }
  const first = s().projects[0];
  return { path: first ? `/projects/${first.id}` : "/" };
}

export async function mockResetWorkspace(): Promise<{ path: string } | { error: string }> {
  store = {
    workspace: null,
    members: [],
    projects: [],
    statuses: [],
    labels: [],
    tasks: [],
    comments: [],
    activity: [],
    seq: 0,
  };
  return { path: "/welcome" };
}

export async function mockUpdateWorkspace(input: {
  name: string;
  industry: string;
  terms: Terms;
}): Promise<void> {
  const st = s();
  if (!st.workspace) return;
  st.workspace = {
    ...st.workspace,
    name: input.name.trim() || st.workspace.name,
    industry: input.industry,
    terms: input.terms,
  };
}

export async function mockCreateProject(input: {
  name: string;
  description?: string;
  templateKey: string;
  color?: string;
  icon?: string;
  dueDate?: string | null;
  withTasks: boolean;
}): Promise<{ id: number } | { error: string }> {
  const st = s();
  const tpl = getTemplate(input.templateKey);
  const project: ProjectT = {
    id: nextId(),
    name: input.name.trim() || "Untitled",
    description: input.description?.trim() || (input.withTasks ? tpl.description : null),
    color: input.color ?? tpl.color,
    icon: input.icon ?? tpl.icon,
    status: "active",
    template: tpl.key,
    startDate: todayISO(),
    dueDate: input.dueDate || null,
    ownerId: st.workspace?.ownerId ?? null,
  };
  st.projects.push(project);

  const statusIds = tpl.statuses.map((x, i) => {
    const row: StatusT = {
      id: nextId(),
      projectId: project.id,
      name: x.name,
      color: x.color,
      category: x.category,
      position: i,
    };
    st.statuses.push(row);
    return row.id;
  });
  const labelIds = tpl.labels.map((l) => {
    const row: LabelT = { id: nextId(), projectId: project.id, name: l.name, color: l.color };
    st.labels.push(row);
    return row.id;
  });

  if (input.withTasks) {
    const teamIds = st.members.map((m) => m.id);
    const perStatus = new Map<number, number>();
    tpl.tasks.forEach((t, i) => {
      const position = perStatus.get(t.status) ?? 0;
      perStatus.set(t.status, position + 1);
      const isDone = tpl.statuses[t.status].category === "done";
      const task: TaskT = {
        id: nextId(),
        projectId: project.id,
        statusId: statusIds[t.status],
        title: t.title,
        description: t.description ?? null,
        priority: t.priority ?? "medium",
        assigneeId: t.assignee != null && teamIds.length ? teamIds[t.assignee % teamIds.length] : null,
        startDate: null,
        dueDate: t.due != null ? addDays(todayISO(), t.due) : null,
        position,
        createdAt: new Date().toISOString(),
        completedAt: isDone ? new Date().toISOString() : null,
        labelIds: t.label != null && labelIds[t.label] != null ? [labelIds[t.label]] : [],
        subtasks: [],
        commentCount: 0,
      };
      task.subtasks = (t.subtasks ?? []).map((title, j): SubtaskT => ({
        id: nextId(),
        taskId: task.id,
        title,
        done: isDone || j === 0,
        position: j,
      }));
      st.tasks.push(task);
    });
  }

  log(project.id, null, `created "${project.name}"`);
  return { id: project.id };
}

export async function mockUpdateProject(
  id: number,
  patch: Partial<{
    name: string;
    description: string | null;
    color: string;
    icon: string;
    status: ProjectStatus;
    startDate: string | null;
    dueDate: string | null;
    ownerId: number | null;
  }>,
): Promise<void> {
  const p = s().projects.find((x) => x.id === id);
  if (!p) return;
  Object.assign(p, patch);
  if (patch.name !== undefined) log(id, null, `updated "${p.name}"`);
}

export async function mockDeleteProject(id: number): Promise<void> {
  const st = s();
  st.projects = st.projects.filter((p) => p.id !== id);
  const taskIds = new Set(st.tasks.filter((t) => t.projectId === id).map((t) => t.id));
  st.tasks = st.tasks.filter((t) => t.projectId !== id);
  st.statuses = st.statuses.filter((x) => x.projectId !== id);
  st.labels = st.labels.filter((x) => x.projectId !== id);
  st.comments = st.comments.filter((c) => !taskIds.has(c.taskId));
  st.activity = st.activity.filter((a) => a.projectId !== id);
}

export async function mockAddStatus(
  projectId: number,
  name: string,
  colorKey: string,
  category: Category,
): Promise<void> {
  const st = s();
  const n = name.trim();
  if (!n) return;
  const max = st.statuses.filter((x) => x.projectId === projectId).reduce((m, x) => Math.max(m, x.position), -1);
  st.statuses.push({ id: nextId(), projectId, name: n, color: colorKey, category, position: max + 1 });
}

export async function mockUpdateStatus(
  id: number,
  patch: Partial<{ name: string; color: string; category: Category }>,
): Promise<void> {
  const st = s();
  const row = st.statuses.find((x) => x.id === id);
  if (!row) return;
  if (patch.name?.trim()) row.name = patch.name.trim();
  if (patch.color) row.color = patch.color;
  if (patch.category && patch.category !== row.category) {
    row.category = patch.category;
    for (const t of st.tasks.filter((x) => x.statusId === id)) syncDone(t, row);
  }
}

export async function mockDeleteStatus(id: number): Promise<void> {
  const st = s();
  const row = st.statuses.find((x) => x.id === id);
  if (!row) return;
  const siblings = st.statuses
    .filter((x) => x.projectId === row.projectId && x.id !== id)
    .sort((a, b) => a.position - b.position);
  if (siblings.length === 0) throw new Error("A workflow needs at least one status");
  const target = [...siblings].reverse().find((x) => x.position < row.position) ?? siblings[0];
  const moving = sortColumn(row.projectId, id);
  moving.forEach((t, i) => {
    t.statusId = target.id;
    t.position = i;
    syncDone(t, target);
  });
  st.statuses = st.statuses.filter((x) => x.id !== id);
  for (const x of st.statuses.filter((x) => x.projectId === row.projectId && x.position > row.position)) x.position--;
}

export async function mockReorderStatuses(orderedIds: number[]): Promise<void> {
  const st = s();
  orderedIds.forEach((id, i) => {
    const row = st.statuses.find((x) => x.id === id);
    if (row) row.position = i;
  });
}

export async function mockAddLabel(projectId: number, name: string, colorKey: string): Promise<void> {
  const n = name.trim();
  if (!n) return;
  s().labels.push({ id: nextId(), projectId, name: n, color: colorKey });
}

export async function mockUpdateLabel(
  id: number,
  patch: Partial<{ name: string; color: string }>,
): Promise<void> {
  const row = s().labels.find((x) => x.id === id);
  if (!row) return;
  if (patch.name?.trim()) row.name = patch.name.trim();
  if (patch.color) row.color = patch.color;
}

export async function mockDeleteLabel(id: number): Promise<void> {
  const st = s();
  st.labels = st.labels.filter((x) => x.id !== id);
  for (const t of st.tasks) t.labelIds = t.labelIds.filter((x) => x !== id);
}

export async function mockCreateTask(
  projectId: number,
  statusId: number,
  title: string,
  opts?: { dueDate?: string | null; assigneeId?: number | null; priority?: Priority },
): Promise<number | null> {
  const t = title.trim();
  if (!t) return null;
  const st = s();
  const status = statusOf(statusId);
  if (!status) return null;
  const task: TaskT = {
    id: nextId(),
    projectId,
    statusId,
    title: t,
    description: null,
    priority: opts?.priority ?? "medium",
    assigneeId: opts?.assigneeId ?? null,
    startDate: null,
    dueDate: opts?.dueDate || null,
    position: sortColumn(projectId, statusId).length,
    createdAt: new Date().toISOString(),
    completedAt: status.category === "done" ? new Date().toISOString() : null,
    labelIds: [],
    subtasks: [],
    commentCount: 0,
  };
  st.tasks.push(task);
  log(projectId, task.id, `created "${t}"`);
  return task.id;
}

export type MockTaskPatch = Partial<{
  title: string;
  description: string | null;
  priority: Priority;
  assigneeId: number | null;
  startDate: string | null;
  dueDate: string | null;
  statusId: number;
  labelIds: number[];
}>;

export async function mockUpdateTask(id: number, patch: MockTaskPatch): Promise<void> {
  const st = s();
  const task = taskOf(id);
  if (!task) return;
  const before = task.title;

  if (patch.statusId !== undefined && patch.statusId !== task.statusId) {
    const status = statusOf(patch.statusId);
    if (status) {
      task.statusId = status.id;
      task.position = sortColumn(task.projectId, status.id).filter((x) => x.id !== id).length;
      syncDone(task, status);
      log(task.projectId, id, `moved "${task.title}" to ${status.name}`);
    }
  }
  if (patch.title !== undefined && patch.title.trim() && patch.title.trim() !== before) {
    task.title = patch.title.trim();
    log(task.projectId, id, `renamed "${before}" to "${task.title}"`);
  }
  if (patch.description !== undefined) task.description = patch.description?.trim() || null;
  if (patch.priority !== undefined && patch.priority !== task.priority) {
    task.priority = patch.priority;
    log(task.projectId, id, `set priority of "${task.title}" to ${patch.priority}`);
  }
  if (patch.assigneeId !== undefined && patch.assigneeId !== task.assigneeId) {
    task.assigneeId = patch.assigneeId;
    const who = st.members.find((m) => m.id === patch.assigneeId)?.name;
    log(task.projectId, id, who ? `assigned "${task.title}" to ${who}` : `unassigned "${task.title}"`);
  }
  if (patch.startDate !== undefined) task.startDate = patch.startDate || null;
  if (patch.dueDate !== undefined && (patch.dueDate || null) !== task.dueDate) {
    task.dueDate = patch.dueDate || null;
    log(
      task.projectId,
      id,
      patch.dueDate
        ? `set due date of "${task.title}" to ${patch.dueDate}`
        : `cleared due date of "${task.title}"`,
    );
  }
  if (patch.labelIds) task.labelIds = [...patch.labelIds];
}

export async function mockMoveTask(
  taskId: number,
  toStatusId: number,
  orderedIds: number[],
): Promise<void> {
  const st = s();
  const task = taskOf(taskId);
  const status = statusOf(toStatusId);
  if (!task || !status) return;
  if (task.statusId !== status.id) {
    task.statusId = status.id;
    log(task.projectId, taskId, `moved "${task.title}" to ${status.name}`);
  }
  syncDone(task, status);
  orderedIds.forEach((id, i) => {
    const t = taskOf(id);
    if (t && t.projectId === task.projectId) t.position = i;
  });
}

export async function mockToggleTaskDone(taskId: number): Promise<void> {
  const st = s();
  const task = taskOf(taskId);
  if (!task) return;
  const list = st.statuses.filter((x) => x.projectId === task.projectId).sort((a, b) => a.position - b.position);
  const current = list.find((x) => x.id === task.statusId);
  const target =
    current?.category === "done"
      ? (list.find((x) => x.category === "todo") ?? list.find((x) => x.category !== "done") ?? list[0])
      : ([...list].reverse().find((x) => x.category === "done") ?? list[list.length - 1]);
  if (!target || target.id === task.statusId) return;
  task.statusId = target.id;
  task.position = sortColumn(task.projectId, target.id).filter((x) => x.id !== taskId).length;
  const wasDone = !!task.completedAt;
  syncDone(task, target);
  log(
    task.projectId,
    taskId,
    target.category === "done" && !wasDone
      ? `completed "${task.title}"`
      : `moved "${task.title}" to ${target.name}`,
  );
}

export async function mockDeleteTask(taskId: number): Promise<void> {
  const st = s();
  const task = taskOf(taskId);
  st.tasks = st.tasks.filter((t) => t.id !== taskId);
  st.comments = st.comments.filter((c) => c.taskId !== taskId);
  st.activity = st.activity.filter((a) => a.taskId !== taskId);
  if (task) log(task.projectId, null, `deleted "${task.title}"`);
}

export async function mockAddSubtask(taskId: number, title: string): Promise<void> {
  const t = title.trim();
  if (!t) return;
  const task = taskOf(taskId);
  if (!task) return;
  task.subtasks.push({
    id: nextId(),
    taskId,
    title: t,
    done: false,
    position: task.subtasks.length,
  });
}

export async function mockSetSubtaskDone(id: number, done: boolean): Promise<void> {
  for (const t of s().tasks) {
    const sub = t.subtasks.find((x) => x.id === id);
    if (sub) {
      sub.done = done;
      return;
    }
  }
}

export async function mockDeleteSubtask(id: number): Promise<void> {
  for (const t of s().tasks) t.subtasks = t.subtasks.filter((x) => x.id !== id);
}

export async function mockAddComment(taskId: number, body: string): Promise<CommentT[]> {
  const b = body.trim();
  if (b) {
    const task = taskOf(taskId);
    if (task) {
      const comment: CommentT = {
        id: nextId(),
        taskId,
        authorId: s().workspace?.ownerId ?? null,
        body: b,
        createdAt: new Date().toISOString(),
      };
      s().comments.push(comment);
      task.commentCount = (task.commentCount ?? 0) + 1;
      log(task.projectId, taskId, `commented on "${task.title}"`);
    }
  }
  return mockComments(taskId);
}

export async function mockDeleteComment(id: number, taskId: number): Promise<CommentT[]> {
  const st = s();
  const comment = st.comments.find((c) => c.id === id);
  st.comments = st.comments.filter((c) => c.id !== id);
  const task = taskOf(taskId);
  if (task && comment) task.commentCount = Math.max(0, (task.commentCount ?? 1) - 1);
  return mockComments(taskId);
}

export async function mockCreateMember(input: {
  name: string;
  email?: string;
  title?: string;
  color: string;
}): Promise<void> {
  const name = input.name.trim();
  if (!name) return;
  s().members.push({
    id: nextId(),
    name,
    email: input.email?.trim() || null,
    title: input.title?.trim() || null,
    color: input.color,
  });
}

export async function mockUpdateMember(
  id: number,
  input: { name: string; email?: string | null; title?: string | null; color: string },
): Promise<void> {
  const m = s().members.find((x) => x.id === id);
  if (!m || !input.name.trim()) return;
  m.name = input.name.trim();
  m.email = input.email?.trim() || null;
  m.title = input.title?.trim() || null;
  m.color = input.color;
}

export async function mockDeleteMember(id: number): Promise<void> {
  const st = s();
  if (st.members.length <= 1) throw new Error("You need at least one team member");
  const rest = st.members.filter((m) => m.id !== id);
  st.members = rest;
  for (const t of st.tasks) if (t.assigneeId === id) t.assigneeId = null;
  for (const c of st.comments) if (c.authorId === id) c.authorId = null;
  if (st.workspace && st.workspace.ownerId === id) st.workspace.ownerId = rest[0]?.id ?? null;
}
