import Link from "@/site/navigation";
import { AlertCircle, CalendarDays } from "lucide-react";
import { color } from "@/site/lib/colors";
import { formatShort } from "@/site/lib/dates";
import { cn } from "@/site/lib/utils";
import { AvatarStack, ProgressBar } from "./ui";
const PROJECT_STATUS = {
  active: { label: "Active", cls: "bg-emerald-50 text-emerald-700 ring-emerald-200" },
  on_hold: { label: "On hold", cls: "bg-amber-50 text-amber-700 ring-amber-200" },
  completed: { label: "Completed", cls: "bg-indigo-50 text-indigo-700 ring-indigo-200" },
  archived: { label: "Archived", cls: "bg-slate-100 text-slate-600 ring-slate-200" }
};
function ProjectCard({
  project,
  members,
  taskWord
}) {
  const people = members.filter((m) => project.memberIds.includes(m.id));
  const pct = project.total ? Math.round(project.done / project.total * 100) : 0;
  const st = PROJECT_STATUS[project.status];
  return <Link
    href={`/projects/${project.id}`}
    className="group flex flex-col rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-md"
  >
      <div className="flex items-start gap-3">
        <div className={cn("flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-xl", color(project.color).soft)}>
          {project.icon}
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-indigo-700">{project.name}</h3>
          <p className="mt-0.5 line-clamp-1 text-xs text-slate-500">{project.description || "No description"}</p>
        </div>
        {project.status !== "active" && <span className={cn("shrink-0 rounded-md px-1.5 py-0.5 text-[11px] font-medium ring-1 ring-inset", st.cls)}>{st.label}</span>}
      </div>

      <div className="mt-4">
        <div className="mb-1.5 flex items-center justify-between text-xs">
          <span className="text-slate-500">
            {project.done}/{project.total} {taskWord}
          </span>
          <span className="font-medium text-slate-700">{pct}%</span>
        </div>
        <ProgressBar value={project.done} total={project.total} colorKey={project.color} />
      </div>

      <div className="mt-4 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs text-slate-500">
          {project.overdue > 0 ? <span className="inline-flex items-center gap-1 rounded-md bg-red-50 px-1.5 py-0.5 font-medium text-red-700">
              <AlertCircle className="h-3 w-3" /> {project.overdue} overdue
            </span> : project.dueDate ? <span className="inline-flex items-center gap-1">
              <CalendarDays className="h-3.5 w-3.5" /> {formatShort(project.dueDate)}
            </span> : <span className="text-slate-400">No target date</span>}
        </div>
        <AvatarStack people={people} />
      </div>
    </Link>;
}
export {
  PROJECT_STATUS,
  ProjectCard
};
