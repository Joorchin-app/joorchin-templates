"use server";

import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import { and, asc, eq, inArray, isNull, ne, sql } from "drizzle-orm";
import { db } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
import {
  isMock,
  mockAddComment,
  mockAddLabel,
  mockAddStatus,
  mockAddSubtask,
  mockCompleteOnboarding,
  mockCreateMember,
  mockCreateProject,
  mockCreateTask,
  mockDeleteComment,
  mockDeleteLabel,
  mockDeleteMember,
  mockDeleteProject,
  mockDeleteStatus,
  mockDeleteSubtask,
  mockDeleteTask,
  mockMoveTask,
  mockReorderStatuses,
  mockResetWorkspace,
  mockSetSubtaskDone,
  mockToggleTaskDone,
  mockUpdateLabel,
  mockUpdateMember,
  mockUpdateProject,
  mockUpdateStatus,
  mockUpdateTask,
  mockUpdateWorkspace,
} from "@/lib/mock";
import {
  activity,
  comments,
  labels,
  members,
  projects,
  statuses,
  subtasks,
  taskLabels,
  tasks,
  workspace,
} from "@/db/schema";
import { getIndustry, getTemplate, SAMPLE_TEAM } from "@/lib/templates";
import { addDays, todayISO } from "@/lib/dates";
import { getTaskActivity, getTaskComments, MEMBER_COOKIE, searchEverything } from "@/lib/queries";
import type { ActivityT, Category, CommentT, Priority, ProjectStatus } from "@/lib/types";

/* ----------------------------- helpers ----------------------------- */

function refresh() {
  revalidatePath("/", "layout");
}

/** Who is acting: the signed-in member, else the workspace owner. Never a stale id. */
async function actorId(): Promise<number | null> {
  await ensureSchema();
  const jar = await cookies();
  const id = Number(jar.get(MEMBER_COOKIE)?.value);
  if (id) {
    const [m] = await db.select({ id: members.id }).from(members).where(eq(members.id, id));
    if (m) return m.id;
  }
  const [w] = await db.select({ ownerId: workspace.ownerId }).from(workspace).limit(1);
  if (!w?.ownerId) return null;
  const [owner] = await db.select({ id: members.id }).from(members).where(eq(members.id, w.ownerId));
  return owner?.id ?? null;
}

async function log(projectId: number, taskId: number | null, message: string) {
  await db.insert(activity).values({ projectId, taskId, actorId: await actorId(), message });
}

async function nextTaskPosition(statusId: number) {
  const [r] = await db
    .select({ m: sql<number>`coalesce(max(${tasks.position}), -1)` })
    .from(tasks)
    .where(eq(tasks.statusId, statusId));
  return Number(r?.m ?? -1) + 1;
}

function clean(s: string | null | undefined, max = 200) {
  return (s ?? "").trim().slice(0, max);
}

/**
 * Server actions must not throw: an unhandled error makes Next answer the POST
 * with an HTML page, which the browser reports as "an unexpected response".
 * Errors are returned as values so the UI can show the real reason.
 */
/** Runs a mock mutation and revalidates exactly like the database path does. */
async function mockRun<T>(fn: () => T | Promise<T>): Promise<T> {
  const result = await fn();
  refresh();
  return result;
}

function errMessage(e: unknown): string {
  if (e instanceof Error) {
    // Drizzle wraps the database error: its message starts with the SQL text,
    // while the actual reason lives on `cause`.
    const cause = (e as { cause?: unknown }).cause;
    if (cause instanceof Error && cause.message) return cause.message.slice(0, 300);
    return e.message.slice(0, 300);
  }
  return String(e).slice(0, 300);
}

async function setActiveMember(id: number) {
  const jar = await cookies();
  jar.set(MEMBER_COOKIE, String(id), {
    path: "/",
    httpOnly: true,
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 365,
  });
}

type SeedOptions = {
  name: string;
  description?: string | null;
  icon?: string;
  color?: string;
  templateKey: string;
  startDate?: string | null;
  dueDate?: string | null;
  ownerId?: number | null;
  withTasks: boolean;
  teamIds: number[];
};

/** Creates a project with the workflow, labels and (optionally) sample tasks of a template. */
async function seedProject(o: SeedOptions): Promise<number> {
  const tpl = getTemplate(o.templateKey);
  const [project] = await db
    .insert(projects)
    .values({
      name: o.name,
      description: o.description || (o.withTasks ? tpl.description : null),
      icon: o.icon ?? tpl.icon,
      color: o.color ?? tpl.color,
      template: tpl.key,
      startDate: o.startDate ?? null,
      dueDate: o.dueDate ?? null,
      ownerId: o.ownerId ?? null,
    })
    .returning({ id: projects.id });

  const statusRows = await db
    .insert(statuses)
    .values(
      tpl.statuses.map((s, i) => ({
        projectId: project.id,
        name: s.name,
        color: s.color,
        category: s.category,
        position: i,
      })),
    )
    .returning({ id: statuses.id });
  const labelRows = await db
    .insert(labels)
    .values(tpl.labels.map((l) => ({ projectId: project.id, name: l.name, color: l.color })))
    .returning({ id: labels.id });

  if (o.withTasks) {
    const today = todayISO();
    const perStatus = new Map<number, number>();
    const rows = tpl.tasks.map((t, i) => {
      const pos = perStatus.get(t.status) ?? 0;
      perStatus.set(t.status, pos + 1);
      const isDone = tpl.statuses[t.status].category === "done";
      return {
        projectId: project.id,
        statusId: statusRows[t.status].id,
        title: t.title,
        description: t.description ?? null,
        priority: t.priority ?? "medium",
        assigneeId:
          t.assignee != null && o.teamIds.length
            ? o.teamIds[t.assignee % o.teamIds.length]
            : null,
        dueDate: t.due != null ? addDays(today, t.due) : null,
        position: pos,
        completedAt: isDone ? new Date(Date.now() - (i + 1) * 86400000) : null,
      };
    });
    const inserted = await db.insert(tasks).values(rows).returning({ id: tasks.id });

    const tl: { taskId: number; labelId: number }[] = [];
    const subs: { taskId: number; title: string; done: boolean; position: number }[] = [];
    tpl.tasks.forEach((t, i) => {
      if (t.label != null && labelRows[t.label]) tl.push({ taskId: inserted[i].id, labelId: labelRows[t.label].id });
      const isDone = tpl.statuses[t.status].category === "done";
      t.subtasks?.forEach((title, j) =>
        subs.push({ taskId: inserted[i].id, title, done: isDone || j === 0, position: j }),
      );
    });
    if (tl.length) await db.insert(taskLabels).values(tl);
    if (subs.length) await db.insert(subtasks).values(subs);
  }

  await db.insert(activity).values({
    projectId: project.id,
    actorId: o.ownerId ?? (await actorId()),
    message: `created "${o.name}"`,
  });
  return project.id;
}

/* ---------------------------- onboarding --------------------------- */

export async function completeOnboarding(input: {
  workspaceName: string;
  memberName: string;
  industry: string;
  sample: boolean;
}): Promise<{ path: string } | { error: string }> {
  if (isMock()) return mockRun(() => mockCompleteOnboarding(input));
  try {
    await ensureSchema();
    const [existing] = await db.select({ id: workspace.id }).from(workspace).limit(1);
    if (existing) {
      const [first] = await db.select({ id: projects.id }).from(projects).orderBy(asc(projects.id)).limit(1);
      refresh();
      return { path: first ? `/projects/${first.id}` : "/" };
    }

    const industry = getIndustry(input.industry);
    const [owner] = await db
      .insert(members)
      .values({ name: clean(input.memberName, 80) || "Me", title: "Workspace owner", color: "indigo" })
      .returning({ id: members.id });

    await db.insert(workspace).values({
      name: clean(input.workspaceName, 80) || "My workspace",
      industry: industry.key,
      projectTerm: industry.terms.project,
      projectTermPlural: industry.terms.projects,
      taskTerm: industry.terms.task,
      taskTermPlural: industry.terms.tasks,
      ownerId: owner.id,
    });

    let teamIds: number[] = [owner.id];
    if (input.sample) {
      const team = await db.insert(members).values(SAMPLE_TEAM).returning({ id: members.id });
      teamIds = [owner.id, ...team.map((t) => t.id)];
    }

    const pid = await seedProject({
      name: industry.sampleProjectName,
      templateKey: industry.template,
      withTasks: input.sample,
      teamIds,
      ownerId: owner.id,
      dueDate: addDays(todayISO(), 21),
    });

    await setActiveMember(owner.id);
    refresh();
    return { path: `/projects/${pid}` };
  } catch (e) {
    console.error("[setup] onboarding failed:", e);
    return { error: errMessage(e) };
  }
}

export async function resetWorkspace(): Promise<{ path: string } | { error: string }> {
  if (isMock()) return mockRun(() => mockResetWorkspace());
  try {
    await db.delete(projects);
    await db.delete(members);
    await db.delete(workspace);
    const jar = await cookies();
    jar.delete(MEMBER_COOKIE);
    refresh();
    return { path: "/welcome" };
  } catch (e) {
    console.error("[settings] reset failed:", e);
    return { error: errMessage(e) };
  }
}

export async function updateWorkspace(input: {
  name: string;
  industry: string;
  terms: { project: string; projects: string; task: string; tasks: string };
}) {
  if (isMock()) return mockRun(() => mockUpdateWorkspace(input));
  const [w] = await db.select({ id: workspace.id }).from(workspace).limit(1);
  if (!w) return;
  await db
    .update(workspace)
    .set({
      name: clean(input.name, 80) || "My workspace",
      industry: input.industry,
      projectTerm: clean(input.terms.project, 30) || "Project",
      projectTermPlural: clean(input.terms.projects, 30) || "Projects",
      taskTerm: clean(input.terms.task, 30) || "Task",
      taskTermPlural: clean(input.terms.tasks, 30) || "Tasks",
    })
    .where(eq(workspace.id, w.id));
  refresh();
}

/* ----------------------------- projects ---------------------------- */

export async function createProject(input: {
  name: string;
  description?: string;
  templateKey: string;
  color?: string;
  icon?: string;
  dueDate?: string | null;
  withTasks: boolean;
}): Promise<{ id: number } | { error: string }> {
  if (isMock()) return mockRun(() => mockCreateProject(input));
  try {
    const name = clean(input.name, 100);
    if (!name) return { error: "Give it a name first." };
    await ensureSchema();
    const owner = await actorId();
    const all = await db.select({ id: members.id }).from(members).orderBy(asc(members.id));
    const id = await seedProject({
      name,
      description: clean(input.description, 500) || null,
      templateKey: input.templateKey,
      color: input.color,
      icon: input.icon,
      dueDate: input.dueDate || null,
      ownerId: owner,
      withTasks: input.withTasks,
      teamIds: all.map((m) => m.id),
    });
    refresh();
    return { id };
  } catch (e) {
    console.error("[project] create failed:", e);
    return { error: errMessage(e) };
  }
}

export async function updateProject(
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
) {
  if (isMock()) return mockRun(() => mockUpdateProject(id, patch));
  const set: Partial<typeof projects.$inferInsert> = { updatedAt: new Date() };
  if (patch.name !== undefined) {
    const n = clean(patch.name, 100);
    if (n) set.name = n;
  }
  if (patch.description !== undefined) set.description = clean(patch.description, 500) || null;
  if (patch.color !== undefined) set.color = patch.color;
  if (patch.icon !== undefined) set.icon = patch.icon;
  if (patch.status !== undefined) set.status = patch.status;
  if (patch.startDate !== undefined) set.startDate = patch.startDate || null;
  if (patch.dueDate !== undefined) set.dueDate = patch.dueDate || null;
  if (patch.ownerId !== undefined) set.ownerId = patch.ownerId;
  await db.update(projects).set(set).where(eq(projects.id, id));
  refresh();
}

export async function deleteProject(id: number) {
  if (isMock()) return mockRun(() => mockDeleteProject(id));
  await db.delete(projects).where(eq(projects.id, id));
  refresh();
}

/* ------------------------ statuses and labels ---------------------- */

export async function addStatus(projectId: number, name: string, colorKey: string, category: Category) {
  if (isMock()) return mockRun(() => mockAddStatus(projectId, name, colorKey, category));
  const n = clean(name, 40);
  if (!n) return;
  const [r] = await db
    .select({ m: sql<number>`coalesce(max(${statuses.position}), -1)` })
    .from(statuses)
    .where(eq(statuses.projectId, projectId));
  await db.insert(statuses).values({
    projectId,
    name: n,
    color: colorKey,
    category,
    position: Number(r?.m ?? -1) + 1,
  });
  refresh();
}

export async function updateStatus(
  id: number,
  patch: Partial<{ name: string; color: string; category: Category }>,
) {
  if (isMock()) return mockRun(() => mockUpdateStatus(id, patch));
  const set: Partial<typeof statuses.$inferInsert> = {};
  if (patch.name !== undefined) {
    const n = clean(patch.name, 40);
    if (n) set.name = n;
  }
  if (patch.color) set.color = patch.color;
  if (patch.category) set.category = patch.category;
  if (Object.keys(set).length === 0) return;
  await db.update(statuses).set(set).where(eq(statuses.id, id));
  if (patch.category === "done") {
    await db
      .update(tasks)
      .set({ completedAt: new Date() })
      .where(and(eq(tasks.statusId, id), isNull(tasks.completedAt)));
  } else if (patch.category) {
    await db.update(tasks).set({ completedAt: null }).where(eq(tasks.statusId, id));
  }
  refresh();
}

export async function deleteStatus(id: number) {
  if (isMock()) return mockRun(() => mockDeleteStatus(id));
  const [s] = await db.select().from(statuses).where(eq(statuses.id, id));
  if (!s) return;
  const siblings = await db
    .select()
    .from(statuses)
    .where(and(eq(statuses.projectId, s.projectId), ne(statuses.id, id)))
    .orderBy(asc(statuses.position));
  if (siblings.length === 0) throw new Error("A workflow needs at least one status");
  const target = [...siblings].reverse().find((x) => x.position < s.position) ?? siblings[0];
  const base = await nextTaskPosition(target.id);
  const moving = await db
    .select({ id: tasks.id })
    .from(tasks)
    .where(eq(tasks.statusId, id))
    .orderBy(asc(tasks.position));
  for (let i = 0; i < moving.length; i++) {
    await db
      .update(tasks)
      .set({
        statusId: target.id,
        position: base + i,
        completedAt: target.category === "done" ? new Date() : null,
      })
      .where(eq(tasks.id, moving[i].id));
  }
  await db.delete(statuses).where(eq(statuses.id, id));
  refresh();
}

export async function reorderStatuses(orderedIds: number[]) {
  if (isMock()) return mockRun(() => mockReorderStatuses(orderedIds));
  for (let i = 0; i < orderedIds.length; i++) {
    await db.update(statuses).set({ position: i }).where(eq(statuses.id, orderedIds[i]));
  }
  refresh();
}

export async function addLabel(projectId: number, name: string, colorKey: string) {
  if (isMock()) return mockRun(() => mockAddLabel(projectId, name, colorKey));
  const n = clean(name, 30);
  if (!n) return;
  await db.insert(labels).values({ projectId, name: n, color: colorKey });
  refresh();
}

export async function updateLabel(id: number, patch: Partial<{ name: string; color: string }>) {
  if (isMock()) return mockRun(() => mockUpdateLabel(id, patch));
  const set: Partial<typeof labels.$inferInsert> = {};
  if (patch.name !== undefined) {
    const n = clean(patch.name, 30);
    if (n) set.name = n;
  }
  if (patch.color) set.color = patch.color;
  if (Object.keys(set).length === 0) return;
  await db.update(labels).set(set).where(eq(labels.id, id));
  refresh();
}

export async function deleteLabel(id: number) {
  if (isMock()) return mockRun(() => mockDeleteLabel(id));
  await db.delete(labels).where(eq(labels.id, id));
  refresh();
}

/* ------------------------------ tasks ------------------------------ */

type TaskRow = typeof tasks.$inferSelect;

async function applyStatusChange(task: TaskRow, statusId: number, position?: number) {
  const [status] = await db.select().from(statuses).where(eq(statuses.id, statusId));
  if (!status || status.projectId !== task.projectId) throw new Error("Invalid status");
  const wasDone = !!task.completedAt;
  await db
    .update(tasks)
    .set({
      statusId,
      position: position ?? (await nextTaskPosition(statusId)),
      completedAt: status.category === "done" ? (task.completedAt ?? new Date()) : null,
      updatedAt: new Date(),
    })
    .where(eq(tasks.id, task.id));
  if (task.statusId !== statusId) {
    await log(
      task.projectId,
      task.id,
      status.category === "done" && !wasDone
        ? `completed "${task.title}"`
        : `moved "${task.title}" to ${status.name}`,
    );
  }
}

export async function createTask(
  projectId: number,
  statusId: number,
  title: string,
  opts?: { dueDate?: string | null; assigneeId?: number | null; priority?: Priority },
): Promise<number | null> {
  if (isMock()) return mockRun(() => mockCreateTask(projectId, statusId, title, opts));
  const t = clean(title, 300);
  if (!t) return null;
  const [status] = await db.select().from(statuses).where(eq(statuses.id, statusId));
  if (!status || status.projectId !== projectId) throw new Error("Invalid status");
  const [row] = await db
    .insert(tasks)
    .values({
      projectId,
      statusId,
      title: t,
      priority: opts?.priority ?? "medium",
      assigneeId: opts?.assigneeId ?? null,
      dueDate: opts?.dueDate || null,
      position: await nextTaskPosition(statusId),
      completedAt: status.category === "done" ? new Date() : null,
    })
    .returning({ id: tasks.id });
  await log(projectId, row.id, `created "${t}"`);
  refresh();
  return row.id;
}

export async function updateTask(
  id: number,
  patch: Partial<{
    title: string;
    description: string | null;
    priority: Priority;
    assigneeId: number | null;
    startDate: string | null;
    dueDate: string | null;
    statusId: number;
    labelIds: number[];
  }>,
) {
  if (isMock()) return mockRun(() => mockUpdateTask(id, patch));
  const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
  if (!task) return;
  const set: Partial<typeof tasks.$inferInsert> = { updatedAt: new Date() };

  if (patch.title !== undefined) {
    const t = clean(patch.title, 300);
    if (t && t !== task.title) {
      set.title = t;
      await log(task.projectId, id, `renamed "${task.title}" to "${t}"`);
    }
  }
  if (patch.description !== undefined) set.description = patch.description?.trim() ? patch.description.slice(0, 5000) : null;
  if (patch.priority !== undefined && patch.priority !== task.priority) {
    set.priority = patch.priority;
    await log(task.projectId, id, `set priority of "${task.title}" to ${patch.priority}`);
  }
  if (patch.assigneeId !== undefined && patch.assigneeId !== task.assigneeId) {
    set.assigneeId = patch.assigneeId;
    if (patch.assigneeId) {
      const [m] = await db.select({ name: members.name }).from(members).where(eq(members.id, patch.assigneeId));
      await log(task.projectId, id, `assigned "${task.title}" to ${m?.name ?? "someone"}`);
    } else {
      await log(task.projectId, id, `unassigned "${task.title}"`);
    }
  }
  if (patch.startDate !== undefined) set.startDate = patch.startDate || null;
  if (patch.dueDate !== undefined && (patch.dueDate || null) !== task.dueDate) {
    set.dueDate = patch.dueDate || null;
    await log(
      task.projectId,
      id,
      patch.dueDate ? `set due date of "${task.title}" to ${patch.dueDate}` : `cleared due date of "${task.title}"`,
    );
  }

  await db.update(tasks).set(set).where(eq(tasks.id, id));

  if (patch.statusId !== undefined && patch.statusId !== task.statusId) {
    await applyStatusChange({ ...task, title: set.title ?? task.title }, patch.statusId);
  }
  if (patch.labelIds) {
    const valid = patch.labelIds.length
      ? await db
          .select({ id: labels.id })
          .from(labels)
          .where(and(eq(labels.projectId, task.projectId), inArray(labels.id, patch.labelIds)))
      : [];
    await db.delete(taskLabels).where(eq(taskLabels.taskId, id));
    if (valid.length) await db.insert(taskLabels).values(valid.map((l) => ({ taskId: id, labelId: l.id })));
  }
  refresh();
}

/** Drag & drop: move to a status and persist the new order of that column. */
export async function moveTask(taskId: number, toStatusId: number, orderedIds: number[]) {
  if (isMock()) return mockRun(() => mockMoveTask(taskId, toStatusId, orderedIds));
  const [task] = await db.select().from(tasks).where(eq(tasks.id, taskId));
  if (!task) return;
  if (task.statusId !== toStatusId) await applyStatusChange(task, toStatusId, orderedIds.indexOf(taskId));
  for (let i = 0; i < orderedIds.length; i++) {
    await db
      .update(tasks)
      .set({ position: i })
      .where(and(eq(tasks.id, orderedIds[i]), eq(tasks.projectId, task.projectId)));
  }
  refresh();
}

export async function toggleTaskDone(taskId: number) {
  if (isMock()) return mockRun(() => mockToggleTaskDone(taskId));
  const [task] = await db.select().from(tasks).where(eq(tasks.id, taskId));
  if (!task) return;
  const list = await db
    .select()
    .from(statuses)
    .where(eq(statuses.projectId, task.projectId))
    .orderBy(asc(statuses.position));
  const current = list.find((s) => s.id === task.statusId);
  const target =
    current?.category === "done"
      ? (list.find((s) => s.category === "todo") ?? list.find((s) => s.category !== "done") ?? list[0])
      : ([...list].reverse().find((s) => s.category === "done") ?? list[list.length - 1]);
  if (!target || target.id === task.statusId) return;
  await applyStatusChange(task, target.id);
  refresh();
}

export async function deleteTask(taskId: number) {
  if (isMock()) return mockRun(() => mockDeleteTask(taskId));
  await db.delete(tasks).where(eq(tasks.id, taskId));
  refresh();
}

/* ----------------------------- subtasks ---------------------------- */

export async function addSubtask(taskId: number, title: string) {
  if (isMock()) return mockRun(() => mockAddSubtask(taskId, title));
  const t = clean(title, 300);
  if (!t) return;
  const [r] = await db
    .select({ m: sql<number>`coalesce(max(${subtasks.position}), -1)` })
    .from(subtasks)
    .where(eq(subtasks.taskId, taskId));
  await db.insert(subtasks).values({ taskId, title: t, position: Number(r?.m ?? -1) + 1 });
  refresh();
}

export async function setSubtaskDone(id: number, done: boolean) {
  if (isMock()) return mockRun(() => mockSetSubtaskDone(id, done));
  await db.update(subtasks).set({ done }).where(eq(subtasks.id, id));
  refresh();
}

export async function deleteSubtask(id: number) {
  if (isMock()) return mockRun(() => mockDeleteSubtask(id));
  await db.delete(subtasks).where(eq(subtasks.id, id));
  refresh();
}

/* ------------------------ comments and activity -------------------- */

export async function loadTaskExtras(
  taskId: number,
): Promise<{ comments: CommentT[]; activity: ActivityT[] }> {
  const [c, a] = await Promise.all([getTaskComments(taskId), getTaskActivity(taskId)]);
  return { comments: c, activity: a };
}

export async function addComment(taskId: number, body: string): Promise<CommentT[]> {
  if (isMock()) return mockRun(() => mockAddComment(taskId, body));
  const b = clean(body, 4000);
  if (b) {
    const [task] = await db.select().from(tasks).where(eq(tasks.id, taskId));
    if (task) {
      await db.insert(comments).values({ taskId, body: b, authorId: await actorId() });
      await log(task.projectId, taskId, `commented on "${task.title}"`);
    }
  }
  refresh();
  return getTaskComments(taskId);
}

export async function deleteComment(id: number, taskId: number): Promise<CommentT[]> {
  if (isMock()) return mockRun(() => mockDeleteComment(id, taskId));
  await db.delete(comments).where(eq(comments.id, id));
  refresh();
  return getTaskComments(taskId);
}

/* ------------------------------ members ---------------------------- */

export async function createMember(input: {
  name: string;
  email?: string;
  title?: string;
  color: string;
}) {
  if (isMock()) return mockRun(() => mockCreateMember(input));
  const name = clean(input.name, 80);
  if (!name) return;
  await db.insert(members).values({
    name,
    email: clean(input.email, 120) || null,
    title: clean(input.title, 80) || null,
    color: input.color,
  });
  refresh();
}

export async function updateMember(
  id: number,
  input: { name: string; email?: string | null; title?: string | null; color: string },
) {
  if (isMock()) return mockRun(() => mockUpdateMember(id, input));
  const name = clean(input.name, 80);
  if (!name) return;
  await db
    .update(members)
    .set({
      name,
      email: clean(input.email, 120) || null,
      title: clean(input.title, 80) || null,
      color: input.color,
    })
    .where(eq(members.id, id));
  refresh();
}

export async function deleteMember(id: number) {
  if (isMock()) return mockRun(() => mockDeleteMember(id));
  const all = await db.select({ id: members.id }).from(members).orderBy(asc(members.id));
  if (all.length <= 1) throw new Error("You need at least one team member");
  await db.delete(members).where(eq(members.id, id));
  const rest = all.filter((m) => m.id !== id);
  const [w] = await db.select().from(workspace).limit(1);
  if (w && w.ownerId === id) await db.update(workspace).set({ ownerId: rest[0].id }).where(eq(workspace.id, w.id));
  refresh();
}

export async function switchMember(id: number) {
  await setActiveMember(id);
  refresh();
}

/* ------------------------------ search ----------------------------- */

export async function searchAll(q: string) {
  const term = q.trim();
  if (term.length < 1) return { projects: [], tasks: [] };
  return searchEverything(term.slice(0, 80));
}

