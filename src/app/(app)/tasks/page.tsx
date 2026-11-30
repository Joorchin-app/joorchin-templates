import { getCrossTasks, getCurrentMember, getMembers, getProjectSummaries, requireWorkspace } from "@/lib/queries";
import { PageHeader } from "@/components/ui";
import { TasksView } from "./tasks-view";

export const dynamic = "force-dynamic";
export const metadata = { title: "Tasks" };

export default async function TasksPage() {
  const workspace = await requireWorkspace();
  const [tasks, members, projects] = await Promise.all([getCrossTasks(), getMembers(), getProjectSummaries()]);
  const me = await getCurrentMember(members, workspace.ownerId);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
      <PageHeader
        title={`All ${workspace.terms.tasks.toLowerCase()}`}
        subtitle={`Everything across your ${workspace.terms.projects.toLowerCase()}, grouped by when it's due.`}
      />
      <TasksView
        tasks={tasks}
        members={members}
        meId={me?.id ?? null}
        projects={projects.filter((p) => p.status !== "archived").map((p) => ({ id: p.id, name: p.name }))}
      />
    </div>
  );
}
