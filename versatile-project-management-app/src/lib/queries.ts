import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { and, asc, count, desc, eq, ilike, ne, or, sql } from "drizzle-orm";
import { db } from "@/db";
import { ensureSchema } from "@/db/ensure-schema";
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
import {
  isMock,
  mockActivity,
  mockComments,
  mockCrossTasks,
  mockMemberStats,
  mockMembers,
  mockProjectData,
  mockProjectSummaries,
  mockSearch,
  mockTaskActivity,
  mockWorkspace,
} from "@/lib/mock";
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
  WorkspaceT,
} from "./types";
import { toISODate } from "./dates";

export const MEMBER_COOKIE = "pm_member";

/** Every page must have a workspace; otherwise send the user to setup. */
export async function requireWorkspace(): Promise<WorkspaceT> {
  const w = await getWorkspace();
  if (!w) redirect("/welcome");
  return w;
}

export async function getWorkspace(): Promise<WorkspaceT | null> {
  if (isMock()) return mockWorkspace();
  await ensureSchema();
  const [w] = await db.select().from(workspace).limit(1);
  if (!w) return null;
  return {
    id: w.id,
    name: w.name,
    industry: w.industry,
    ownerId: w.ownerId,
    terms: {
      project: w.projectTerm,
      projects: w.projectTermPlural,
      task: w.taskTerm,
      tasks: w.taskTermPlural,
    },
  };
}

export async function getMembers(): Promise<MemberT[]> {
  if (isMock()) return mockMembers();
  return db
    .select({
      id: members.id,
      name: members.name,
      email: members.email,
      title: members.title,
      color: members.color,
    })
    .from(members)
    .orderBy(asc(members.id));
}

export async function getCurrentMember(
  all: MemberT[],
  ownerId: number | null,
): Promise<MemberT | null> {
  const jar = await cookies();
  const id = Number(jar.get(MEMBER_COOKIE)?.value);
  return (
    all.find((m) => m.id === id) ?? all.find((m) => m.id === ownerId) ?? all[0] ?? null
  );
}

function toProject(p: typeof projects.$inferSelect): ProjectT {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    color: p.color,
    icon: p.icon,
    status: p.status as ProjectStatus,
    template: p.template,
    startDate: p.startDate,
    dueDate: p.dueDate,
    ownerId: p.ownerId,
  };
}

export async function getProjectSummaries(): Promise<ProjectSummary[]> {
  if (isMock()) return mockProjectSummaries();
  const [projectRows, taskRows] = await Promise.all([
    db.select().from(projects).orderBy(desc(projects.createdAt)),
    db
      .select({
        projectId: tasks.projectId,
        dueDate: tasks.dueDate,
        assigneeId: tasks.assigneeId,
        category: statuses.category,
      })
      .from(tasks)
      .innerJoin(statuses, eq(tasks.statusId, statuses.id)),
  ]);
  const today = toISODate(new Date());
  const stats = new Map<number, { total: number; done: number; overdue: number; members: Set<number> }>();
  for (const t of taskRows) {
    const s = stats.get(t.projectId) ?? { total: 0, done: 0, overdue: 0, members: new Set<number>() };
    s.total++;
    if (t.category === "done") s.done++;
    else if (t.dueDate && t.dueDate < today) s.overdue++;
    if (t.assigneeId) s.members.add(t.assigneeId);
    stats.set(t.projectId, s);
  }
  return projectRows.map((p) => {
    const s = stats.get(p.id);
    return {
      ...toProject(p),
      total: s?.total ?? 0,
      done: s?.done ?? 0,
      overdue: s?.overdue ?? 0,
      memberIds: s ? [...s.members] : [],
    };
  });
}

export async function getProjectData(id: number) {
  if (isMock()) return mockProjectData(id);
  const [p] = await db.select().from(projects).where(eq(projects.id, id));
  if (!p) return null;

  const [statusRows, labelRows, taskRows, tlRows, subRows, commentRows] = await Promise.all([
    db.select().from(statuses).where(eq(statuses.projectId, id)).orderBy(asc(statuses.position), asc(statuses.id)),
    db.select().from(labels).where(eq(labels.projectId, id)).orderBy(asc(labels.id)),
    db.select().from(tasks).where(eq(tasks.projectId, id)).orderBy(asc(tasks.position), asc(tasks.id)),
    db
      .select({ taskId: taskLabels.taskId, labelId: taskLabels.labelId })
      .from(taskLabels)
      .innerJoin(tasks, eq(taskLabels.taskId, tasks.id))
      .where(eq(tasks.projectId, id)),
    db
      .select({
        id: subtasks.id,
        taskId: subtasks.taskId,
        title: subtasks.title,
        done: subtasks.done,
        position: subtasks.position,
      })
      .from(subtasks)
      .innerJoin(tasks, eq(subtasks.taskId, tasks.id))
      .where(eq(tasks.projectId, id))
      .orderBy(asc(subtasks.position), asc(subtasks.id)),
    db
      .select({ taskId: comments.taskId, n: count() })
      .from(comments)
      .innerJoin(tasks, eq(comments.taskId, tasks.id))
      .where(eq(tasks.projectId, id))
      .groupBy(comments.taskId),
  ]);

  const labelsByTask = new Map<number, number[]>();
  for (const r of tlRows) labelsByTask.set(r.taskId, [...(labelsByTask.get(r.taskId) ?? []), r.labelId]);
  const subsByTask = new Map<number, SubtaskT[]>();
  for (const r of subRows) subsByTask.set(r.taskId, [...(subsByTask.get(r.taskId) ?? []), r]);
  const commentCounts = new Map(commentRows.map((r) => [r.taskId, Number(r.n)]));

  const statusList: StatusT[] = statusRows.map((s) => ({
    id: s.id,
    projectId: s.projectId,
    name: s.name,
    color: s.color,
    category: s.category as Category,
    position: s.position,
  }));
  const labelList: LabelT[] = labelRows.map((l) => ({
    id: l.id,
    projectId: l.projectId,
    name: l.name,
    color: l.color,
  }));
  const taskList: TaskT[] = taskRows.map((t) => ({
    id: t.id,
    projectId: t.projectId,
    statusId: t.statusId,
    title: t.title,
    description: t.description,
    priority: t.priority as Priority,
    assigneeId: t.assigneeId,
    startDate: t.startDate,
    dueDate: t.dueDate,
    position: t.position,
    createdAt: t.createdAt.toISOString(),
    completedAt: t.completedAt ? t.completedAt.toISOString() : null,
    labelIds: labelsByTask.get(t.id) ?? [],
    subtasks: subsByTask.get(t.id) ?? [],
    commentCount: commentCounts.get(t.id) ?? 0,
  }));

  return { project: toProject(p), statuses: statusList, labels: labelList, tasks: taskList };
}

export async function getCrossTasks(): Promise<CrossTask[]> {
  if (isMock()) return mockCrossTasks();
  const rows = await db
    .select({
      id: tasks.id,
      title: tasks.title,
      priority: tasks.priority,
      dueDate: tasks.dueDate,
      assigneeId: tasks.assigneeId,
      completedAt: tasks.completedAt,
      projectId: projects.id,
      projectName: projects.name,
      projectColor: projects.color,
      projectIcon: projects.icon,
      statusName: statuses.name,
      statusColor: statuses.color,
      category: statuses.category,
    })
    .from(tasks)
    .innerJoin(projects, eq(tasks.projectId, projects.id))
    .innerJoin(statuses, eq(tasks.statusId, statuses.id))
    .where(ne(projects.status, "archived"))
    .orderBy(asc(tasks.dueDate), asc(tasks.id));
  return rows.map((r) => ({
    ...r,
    priority: r.priority as Priority,
    category: r.category as Category,
    completedAt: r.completedAt ? r.completedAt.toISOString() : null,
  }));
}

export async function getRecentActivity(limit = 12, projectId?: number): Promise<ActivityT[]> {
  if (isMock()) return mockActivity(limit, projectId);
  const rows = await db
    .select({
      id: activity.id,
      projectId: activity.projectId,
      projectName: projects.name,
      projectIcon: projects.icon,
      taskId: activity.taskId,
      actorId: activity.actorId,
      message: activity.message,
      createdAt: activity.createdAt,
    })
    .from(activity)
    .innerJoin(projects, eq(activity.projectId, projects.id))
    .where(projectId ? eq(activity.projectId, projectId) : undefined)
    .orderBy(desc(activity.createdAt), desc(activity.id))
    .limit(limit);
  return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
}

export async function getTaskComments(taskId: number): Promise<CommentT[]> {
  if (isMock()) return mockComments(taskId);
  const rows = await db
    .select()
    .from(comments)
    .where(eq(comments.taskId, taskId))
    .orderBy(asc(comments.createdAt), asc(comments.id));
  return rows.map((c) => ({
    id: c.id,
    taskId: c.taskId,
    authorId: c.authorId,
    body: c.body,
    createdAt: c.createdAt.toISOString(),
  }));
}

export async function getTaskActivity(taskId: number): Promise<ActivityT[]> {
  if (isMock()) return mockTaskActivity(taskId);
  const rows = await db
    .select()
    .from(activity)
    .where(eq(activity.taskId, taskId))
    .orderBy(desc(activity.createdAt), desc(activity.id))
    .limit(30);
  return rows.map((r) => ({
    id: r.id,
    projectId: r.projectId,
    taskId: r.taskId,
    actorId: r.actorId,
    message: r.message,
    createdAt: r.createdAt.toISOString(),
  }));
}

export async function getMemberStats() {
  if (isMock()) return mockMemberStats();
  const rows = await db
    .select({
      assigneeId: tasks.assigneeId,
      dueDate: tasks.dueDate,
      category: statuses.category,
    })
    .from(tasks)
    .innerJoin(statuses, eq(tasks.statusId, statuses.id))
    .innerJoin(projects, eq(tasks.projectId, projects.id))
    .where(and(sql`${tasks.assigneeId} is not null`, ne(projects.status, "archived")));
  const today = toISODate(new Date());
  const out: Record<number, { open: number; overdue: number; done: number }> = {};
  for (const r of rows) {
    if (r.assigneeId == null) continue;
    const s = (out[r.assigneeId] ??= { open: 0, overdue: 0, done: 0 });
    if (r.category === "done") s.done++;
    else {
      s.open++;
      if (r.dueDate && r.dueDate < today) s.overdue++;
    }
  }
  return out;
}

export async function searchEverything(q: string) {
  if (isMock()) return mockSearch(q);
  const term = `%${q.replace(/[%_]/g, "")}%`;
  const [projectRows, taskRows] = await Promise.all([
    db
      .select({ id: projects.id, name: projects.name, icon: projects.icon, color: projects.color })
      .from(projects)
      .where(or(ilike(projects.name, term), ilike(projects.description, term)))
      .limit(5),
    db
      .select({
        id: tasks.id,
        title: tasks.title,
        projectId: tasks.projectId,
        projectName: projects.name,
        projectColor: projects.color,
      })
      .from(tasks)
      .innerJoin(projects, eq(tasks.projectId, projects.id))
      .where(ilike(tasks.title, term))
      .orderBy(desc(tasks.updatedAt))
      .limit(8),
  ]);
  return { projects: projectRows, tasks: taskRows };
}
