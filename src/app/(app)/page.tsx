import Link from "next/link";
import { AlertTriangle, ArrowRight, CalendarCheck, CheckCircle2, FolderKanban, ListTodo, PartyPopper } from "lucide-react";
import {
  getCrossTasks,
  getCurrentMember,
  getMemberStats,
  getMembers,
  getProjectSummaries,
  getRecentActivity,
  requireWorkspace,
} from "@/lib/queries";
import { addDays, formatDue, todayISO } from "@/lib/dates";
import { color } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { Avatar, EmptyState, PriorityIcon } from "@/components/ui";
import { ProjectCard } from "@/components/project-card";
import { ActivityFeed } from "@/components/activity-feed";
import { NewProjectButton } from "@/components/new-project-button";

export const dynamic = "force-dynamic";
export const metadata = { title: "Dashboard" };

export default async function DashboardPage() {
  const workspace = await requireWorkspace();
  const [members, summaries, crossTasks, activity, stats] = await Promise.all([
    getMembers(),
    getProjectSummaries(),
    getCrossTasks(),
    getRecentActivity(10),
    getMemberStats(),
  ]);
  const me = await getCurrentMember(members, workspace.ownerId);
  const t = workspace.terms;

  const today = todayISO();
  const soon = addDays(today, 7);
  const weekAgo = Date.now() - 7 * 86400000;
  const open = crossTasks.filter((x) => x.category !== "done");
  const overdue = open.filter((x) => x.dueDate && x.dueDate < today);
  const attention = open
    .filter((x) => x.dueDate && x.dueDate <= soon)
    .sort((a, b) => (a.dueDate! < b.dueDate! ? -1 : 1))
    .slice(0, 8);
  const doneThisWeek = crossTasks.filter(
    (x) => x.category === "done" && x.completedAt && new Date(x.completedAt).getTime() >= weekAgo,
  ).length;
  const activeProjects = summaries.filter((p) => p.status === "active");
  const shownProjects = summaries.filter((p) => p.status === "active" || p.status === "on_hold").slice(0, 6);
  const maxOpen = Math.max(1, ...Object.values(stats).map((s) => s.open));

  const cards = [
    { label: `Active ${t.projects.toLowerCase()}`, value: activeProjects.length, icon: FolderKanban, tone: "bg-indigo-50 text-indigo-600" },
    { label: `Open ${t.tasks.toLowerCase()}`, value: open.length, icon: ListTodo, tone: "bg-blue-50 text-blue-600" },
    { label: "Overdue", value: overdue.length, icon: AlertTriangle, tone: overdue.length ? "bg-red-50 text-red-600" : "bg-slate-100 text-slate-500", alert: overdue.length > 0 },
    { label: "Done this week", value: doneThisWeek, icon: CheckCircle2, tone: "bg-emerald-50 text-emerald-600" },
  ];

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
      <div className="mb-7 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm text-slate-500">
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back{me ? `, ${me.name.split(" ")[0]}` : ""}
          </h1>
        </div>
        <NewProjectButton />
      </div>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-500">{c.label}</span>
              <span className={cn("flex h-8 w-8 items-center justify-center rounded-lg", c.tone)}>
                <c.icon className="h-4 w-4" />
              </span>
            </div>
            <p
              className={cn(
                "tnum mt-2 text-3xl font-semibold tracking-tight",
                c.alert ? "text-red-600" : "text-slate-900",
              )}
            >
              {c.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-3.5">
            <h2 className="text-sm font-semibold text-slate-900">Needs attention</h2>
            <Link href="/tasks" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700">
              All {t.tasks.toLowerCase()} <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {attention.length === 0 ? (
            <div className="flex flex-col items-center px-6 py-10 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <PartyPopper className="h-5 w-5" />
              </span>
              <p className="mt-3 text-sm font-medium text-slate-900">You&apos;re all caught up</p>
              <p className="mt-1 text-sm text-slate-500">Nothing is overdue or due in the next 7 days.</p>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {attention.map((task) => {
                const assignee = members.find((m) => m.id === task.assigneeId) ?? null;
                const late = task.dueDate! < today;
                return (
                  <li key={task.id}>
                    <Link
                      href={`/projects/${task.projectId}?task=${task.id}`}
                      className="flex items-center gap-3 px-5 py-3 transition hover:bg-slate-50"
                    >
                      <PriorityIcon priority={task.priority} className="h-4 w-4 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-slate-900">{task.title}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-500">
                          <span className={cn("h-1.5 w-1.5 rounded-full", color(task.projectColor).dot)} />
                          <span className="truncate">{task.projectName}</span>
                          <span className="text-slate-300">•</span>
                          <span className="truncate">{task.statusName}</span>
                        </p>
                      </div>
                      <span className={cn("inline-flex shrink-0 items-center gap-1 text-xs font-medium", late ? "text-red-600" : "text-slate-500")}>
                        <CalendarCheck className="h-3.5 w-3.5" />
                        {formatDue(task.dueDate)}
                      </span>
                      <Avatar member={assignee} />
                    </Link>
                  </li>
                );
              })}
            </ul>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-slate-900">Team workload</h2>
          <ul className="space-y-4">
            {members.map((m) => {
              const s = stats[m.id] ?? { open: 0, overdue: 0, done: 0 };
              return (
                <li key={m.id} className="flex items-center gap-3">
                  <Avatar member={m} size="md" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between text-sm">
                      <span className="truncate font-medium text-slate-800">{m.name}</span>
                      <span className="shrink-0 text-xs text-slate-500">
                        {s.open} open{s.overdue > 0 && <span className="ml-1 font-medium text-red-600">· {s.overdue} late</span>}
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-slate-100">
                      <div
                        className={cn("h-full rounded-full", color(m.color).dot)}
                        style={{ width: `${(s.open / maxOpen) * 100}%` }}
                      />
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <Link href="/team" className="mt-5 inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700">
            Manage team <ArrowRight className="h-3 w-3" />
          </Link>
        </section>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <section className="lg:col-span-2">
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-900">Your {t.projects.toLowerCase()}</h2>
            <Link href="/projects" className="inline-flex items-center gap-1 text-xs font-medium text-indigo-600 hover:text-indigo-700">
              View all <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          {shownProjects.length === 0 ? (
            <EmptyState
              icon={<FolderKanban className="h-5 w-5" />}
              title={`No ${t.projects.toLowerCase()} yet`}
              description={`Create your first ${t.project.toLowerCase()} from a template that fits your business.`}
              action={<NewProjectButton />}
            />
          ) : (
            <div className="grid gap-4 sm:grid-cols-2">
              {shownProjects.map((p) => (
                <ProjectCard key={p.id} project={p} members={members} taskWord={t.tasks.toLowerCase()} />
              ))}
            </div>
          )}
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold text-slate-900">Recent activity</h2>
          <ActivityFeed items={activity} members={members} />
        </section>
      </div>
    </div>
  );
}
