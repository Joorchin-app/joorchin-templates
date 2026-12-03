# versatile-project-management-app — source inventory

Source commit: `72a2eeb954379e27df2dcaf7ca78467f2a56e273`. Original runtime is retained in Git history, not in the delivered archive.


### Routes and UI

- `versatile-project-management-app/src/app/(app)/error.tsx`

- `versatile-project-management-app/src/app/(app)/layout.tsx`: /welcome

- `versatile-project-management-app/src/app/(app)/loading.tsx`

- `versatile-project-management-app/src/app/(app)/page.tsx`: /projects, /tasks, /team

- `versatile-project-management-app/src/app/(app)/projects/[id]/board.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/calendar-view.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/list-view.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/new-task-modal.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/not-found.tsx`: /projects

- `versatile-project-management-app/src/app/(app)/projects/[id]/page.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/project-settings.tsx`: /projects

- `versatile-project-management-app/src/app/(app)/projects/[id]/project-view.tsx`: /projects

- `versatile-project-management-app/src/app/(app)/projects/[id]/quick-add.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/task-card.tsx`

- `versatile-project-management-app/src/app/(app)/projects/[id]/task-drawer.tsx`

- `versatile-project-management-app/src/app/(app)/projects/page.tsx`

- `versatile-project-management-app/src/app/(app)/projects/projects-browser.tsx`

- `versatile-project-management-app/src/app/(app)/settings/page.tsx`

- `versatile-project-management-app/src/app/(app)/settings/settings-form.tsx`

- `versatile-project-management-app/src/app/(app)/tasks/page.tsx`

- `versatile-project-management-app/src/app/(app)/tasks/tasks-view.tsx`

- `versatile-project-management-app/src/app/(app)/team/page.tsx`

- `versatile-project-management-app/src/app/(app)/team/team-view.tsx`

- `versatile-project-management-app/src/app/actions.ts`: /, /welcome

- `versatile-project-management-app/src/app/error.tsx`: /

- `versatile-project-management-app/src/app/global-error.tsx`

- `versatile-project-management-app/src/app/globals.css`

- `versatile-project-management-app/src/app/layout.tsx`

- `versatile-project-management-app/src/app/welcome/page.tsx`: /

- `versatile-project-management-app/src/app/welcome/welcome-form.tsx`

### Data, persistence and services

- `versatile-project-management-app/src/app/actions.ts`: completeOnboarding, resetWorkspace, updateWorkspace, createProject, updateProject, deleteProject, addStatus, updateStatus, deleteStatus, reorderStatuses, addLabel, updateLabel, deleteLabel, createTask, updateTask, moveTask, toggleTaskDone, deleteTask, addSubtask, setSubtaskDone, deleteSubtask, loadTaskExtras, addComment, deleteComment, createMember, updateMember, deleteMember, switchMember, searchAll; 

- `versatile-project-management-app/src/db/ensure-schema.ts`: ensureSchema; 

- `versatile-project-management-app/src/db/index.ts`: pool, db; process.env.DATABASE_URL; process.env.NODE_ENV

- `versatile-project-management-app/src/db/schema.ts`: workspace, members, projects, statuses, labels, tasks, taskLabels, subtasks, comments, activity; 

- `versatile-project-management-app/src/lib/colors.ts`: ColorStyle, COLORS, COLOR_KEYS, color, PROJECT_ICONS; 

- `versatile-project-management-app/src/lib/dates.ts`: toISODate, todayISO, parseISODate, addDays, diffDays, isOverdue, formatShort, formatDue, timeAgo, monthLabel; 

- `versatile-project-management-app/src/lib/mock.ts`: isMock, mockWorkspace, mockMembers, mockProjectSummaries, mockProjectData, mockCrossTasks, mockActivity, mockComments, mockTaskActivity, mockMemberStats, mockSearch, mockCompleteOnboarding, mockResetWorkspace, mockUpdateWorkspace, mockCreateProject, mockUpdateProject, mockDeleteProject, mockAddStatus, mockUpdateStatus, mockDeleteStatus, mockReorderStatuses, mockAddLabel, mockUpdateLabel, mockDeleteLabel, mockCreateTask, MockTaskPatch, mockUpdateTask, mockMoveTask, mockToggleTaskDone, mockDeleteTask, mockAddSubtask, mockSetSubtaskDone, mockDeleteSubtask, mockAddComment, mockDeleteComment, mockCreateMember, mockUpdateMember, mockDeleteMember; process.env.DATA_SOURCE

- `versatile-project-management-app/src/lib/queries.ts`: MEMBER_COOKIE, requireWorkspace, getWorkspace, getMembers, getCurrentMember, getProjectSummaries, getProjectData, getCrossTasks, getRecentActivity, getTaskComments, getTaskActivity, getMemberStats, searchEverything; 

- `versatile-project-management-app/src/lib/task-ops.ts`: TaskPatch, Op, applyOp, TaskActions, sortTasks, isDoneCategory, Filters, NO_FILTERS, filtersActive, matchesFilters; 

- `versatile-project-management-app/src/lib/templates.ts`: TemplateStatus, TemplateLabel, TemplateTask, ProjectTemplate, SAMPLE_TEAM, TEMPLATES, getTemplate, Industry, INDUSTRIES, getIndustry; 

- `versatile-project-management-app/src/lib/types.ts`: Priority, Category, ProjectStatus, Terms, WorkspaceT, MemberT, ProjectT, ProjectSummary, StatusT, LabelT, SubtaskT, TaskT, CommentT, ActivityT, CrossTask; 

- `versatile-project-management-app/src/lib/utils.ts`: cn, inputCls, labelCls, initials, plural; 

### Assets, content and environment

- Environment references: DATABASE_URL. Target identity is injected `VITE_APP_ID`, deployment base is `VITE_BASE`; original server/database environment is not carried over.

- Copy, dictionaries, direction and page titles are retained from the listed source UI/content modules.


See `PARITY.md` for the target mapping and gaps.


## Source record shapes
- `src/app/actions.ts`: `SeedOptions`: `name: string`, `description: string | null`, `icon: string`, `color: string`, `templateKey: string`, `startDate: string | null`, `dueDate: string | null`, `ownerId: number | null`, `withTasks: boolean`, `teamIds: number[]`
- `src/components/terms.tsx`: `Ctx`: `terms: { project: "Project", projects: "Projects", task: "Task", tasks: "Tasks" },`, `defaultTemplate: "blank",`
- `src/lib/colors.ts`: `ColorStyle`: `dot: string`, `solid: string`, `badge: string`, `soft: string`, `text: string`, `topBorder: string`, `swatch: string`
- `src/lib/mock.ts`: `Store`: `workspace: WorkspaceT | null`, `members: MemberT[]`, `projects: ProjectT[]`, `statuses: StatusT[]`, `labels: LabelT[]`, `tasks: TaskT[]`, `comments: CommentT[]`, `activity: ActivityT[]`, `seq: number`; `ProjectSpec`: `name: string`, `description: string`, `template: string`, `icon: string`, `color: string`, `start: number`, `due: number`, `status: ProjectStatus`
- `src/lib/task-ops.ts`: `TaskActions`: `patch: (id: number, patch: TaskPatch) => void`, `move: (id: number, statusId: number, orderedIds: number[]) => void`, `toggleDone: (id: number) => void`, `create: (statusId: number, title: string, opts?: { dueDate?: string | null`, `remove: (id: number) => void`, `addSubtask: (taskId: number, title: string) => void`, `toggleSubtask: (taskId: number, subId: number, done: boolean) => void`, `removeSubtask: (taskId: number, subId: number) => void`; `Filters`: `q: string`, `assignee: "all" | "none" | number`, `priority: "all" | Priority`, `label: "all" | number`
- `src/lib/templates.ts`: `TemplateStatus`: `title: string`, `status: number`, `priority: Priority`, `label: number`, `due: number`, `subtasks: string[]`, `description: string`, `assignee: number`; `ProjectTemplate`: `key: string`, `name: string`, `description: string`, `icon: string`, `color: string`, `statuses: TemplateStatus[]`, `labels: TemplateLabel[]`, `tasks: TemplateTask[]`; `Industry`: `key: string`, `name: string`, `emoji: string`, `blurb: string`, `terms: Terms`, `template: string`, `sampleProjectName: string`
- `src/lib/types.ts`: `Terms`: `project: string`, `projects: string`, `task: string`, `tasks: string`; `WorkspaceT`: `id: number`, `name: string`, `industry: string`, `terms: Terms`, `ownerId: number | null`; `MemberT`: `id: number`, `name: string`, `email: string | null`, `title: string | null`, `color: string`; `ProjectT`: `id: number`, `name: string`, `description: string | null`, `color: string`, `icon: string`, `status: ProjectStatus`, `template: string`, `startDate: string | null`, `dueDate: string | null`, `ownerId: number | null`; `StatusT`: `id: number`, `projectId: number`, `name: string`, `color: string`, `category: Category`, `position: number`; `LabelT`: `id: number`, `projectId: number`, `name: string`, `color: string`; `SubtaskT`: `id: number`, `taskId: number`, `title: string`, `done: boolean`, `position: number`; `TaskT`: `id: number`, `projectId: number`, `statusId: number`, `title: string`, `description: string | null`, `priority: Priority`, `assigneeId: number | null`, `startDate: string | null`, `dueDate: string | null`, `position: number`, `createdAt: string`, `completedAt: string | null`, `labelIds: number[]`, `subtasks: SubtaskT[]`, `commentCount: number`; `CommentT`: `id: number`, `taskId: number`, `authorId: number | null`, `body: string`, `createdAt: string`; `ActivityT`: `id: number`, `projectId: number`, `projectName: string`, `projectIcon: string`, `taskId: number | null`, `actorId: number | null`, `message: string`, `createdAt: string`; `CrossTask`: `id: number`, `title: string`, `priority: Priority`, `dueDate: string | null`, `assigneeId: number | null`, `projectId: number`, `projectName: string`, `projectColor: string`, `projectIcon: string`, `statusName: string`, `statusColor: string`, `category: Category`, `completedAt: string | null`
- Original SQL relations: projects.ownerId → members; statuses/labels/tasks/activity.projectId → projects; tasks.statusId → statuses; tasks.assigneeId and comments.authorId/activity.actorId → members; subtasks/comments/activity.taskId → tasks; taskLabels joins tasks and labels. In the target, opaque IDs and declared relationTarget fields replace SQL foreign keys, while task label IDs are a serialized string list.
- Source table fields are fully listed in the original `src/db/schema.ts` (retained in Git history). Canonical destination fields and private app-owner permissions are declared in `joorchin/models.json`; there is no database runtime in the port.
