"use client";
import { useMemo, useState } from "react";
import { FolderKanban, Search } from "lucide-react";
import { cn, inputCls } from "@/site/lib/utils";
import { EmptyState } from "@/site/components/ui";
import { ProjectCard } from "@/site/components/project-card";
import { NewProjectButton } from "@/site/components/new-project-button";
import { useTerms } from "@/site/components/terms";
const TABS = [
  { key: "active", label: "Active" },
  { key: "on_hold", label: "On hold" },
  { key: "completed", label: "Completed" },
  { key: "archived", label: "Archived" },
  { key: "all", label: "All" }
];
function ProjectsBrowser({ projects, members }) {
  const terms = useTerms();
  const [tab, setTab] = useState("active");
  const [q, setQ] = useState("");
  const counts = useMemo(() => {
    const c = { all: projects.length };
    for (const p of projects) c[p.status] = (c[p.status] ?? 0) + 1;
    return c;
  }, [projects]);
  const shown = projects.filter(
    (p) => (tab === "all" || p.status === tab) && (!q.trim() || (p.name + " " + (p.description ?? "")).toLowerCase().includes(q.trim().toLowerCase()))
  );
  return <>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
          {TABS.map((t) => <button
    key={t.key}
    onClick={() => setTab(t.key)}
    className={cn(
      "flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3 py-1.5 text-sm font-medium transition",
      tab === t.key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800"
    )}
  >
              {t.label}
              <span className="text-xs text-slate-400">{counts[t.key] ?? 0}</span>
            </button>)}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
    value={q}
    onChange={(e) => setQ(e.target.value)}
    placeholder={`Filter ${terms.projectsLower}\u2026`}
    className={cn(inputCls, "pl-9")}
  />
        </div>
      </div>

      {shown.length === 0 ? <EmptyState
    icon={<FolderKanban className="h-5 w-5" />}
    title={q ? "No matches" : `No ${terms.projectsLower} here`}
    description={q ? "Try a different search term." : `Create a ${terms.projectLower} from a template and start adding ${terms.tasksLower}.`}
    action={!q && <NewProjectButton />}
  /> : <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((p) => <ProjectCard key={p.id} project={p} members={members} taskWord={terms.tasksLower} />)}
        </div>}
    </>;
}
export {
  ProjectsBrowser
};
