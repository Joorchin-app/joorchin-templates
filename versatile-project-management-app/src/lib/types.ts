export type Priority = "low" | "medium" | "high" | "urgent";
export type Category = "todo" | "active" | "done";
export type ProjectStatus = "active" | "on_hold" | "completed" | "archived";

export type Terms = {
  project: string;
  projects: string;
  task: string;
  tasks: string;
};

export type WorkspaceT = {
  id: number;
  name: string;
  industry: string;
  terms: Terms;
  ownerId: number | null;
};

export type MemberT = {
  id: number;
  name: string;
  email: string | null;
  title: string | null;
  color: string;
};

export type ProjectT = {
  id: number;
  name: string;
  description: string | null;
  color: string;
  icon: string;
  status: ProjectStatus;
  template: string;
  startDate: string | null;
  dueDate: string | null;
  ownerId: number | null;
};

export type ProjectSummary = ProjectT & {
  total: number;
  done: number;
  overdue: number;
  memberIds: number[];
};

export type StatusT = {
  id: number;
  projectId: number;
  name: string;
  color: string;
  category: Category;
  position: number;
};

export type LabelT = {
  id: number;
  projectId: number;
  name: string;
  color: string;
};

export type SubtaskT = {
  id: number;
  taskId: number;
  title: string;
  done: boolean;
  position: number;
};

export type TaskT = {
  id: number;
  projectId: number;
  statusId: number;
  title: string;
  description: string | null;
  priority: Priority;
  assigneeId: number | null;
  startDate: string | null;
  dueDate: string | null;
  position: number;
  createdAt: string;
  completedAt: string | null;
  labelIds: number[];
  subtasks: SubtaskT[];
  commentCount: number;
};

export type CommentT = {
  id: number;
  taskId: number;
  authorId: number | null;
  body: string;
  createdAt: string;
};

export type ActivityT = {
  id: number;
  projectId: number;
  projectName?: string;
  projectIcon?: string;
  taskId: number | null;
  actorId: number | null;
  message: string;
  createdAt: string;
};

/** A task enriched with project + status info for cross-project views. */
export type CrossTask = {
  id: number;
  title: string;
  priority: Priority;
  dueDate: string | null;
  assigneeId: number | null;
  projectId: number;
  projectName: string;
  projectColor: string;
  projectIcon: string;
  statusName: string;
  statusColor: string;
  category: Category;
  completedAt: string | null;
};
