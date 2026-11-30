import { getMembers, getProjectSummaries, requireWorkspace } from "@/lib/queries";
import { PageHeader } from "@/components/ui";
import { NewProjectButton } from "@/components/new-project-button";
import { ProjectsBrowser } from "./projects-browser";

export const dynamic = "force-dynamic";
export const metadata = { title: "Projects" };

export default async function ProjectsPage() {
  const workspace = await requireWorkspace();
  const [projects, members] = await Promise.all([getProjectSummaries(), getMembers()]);
  const t = workspace.terms;

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
      <PageHeader
        title={t.projects}
        subtitle={`Every ${t.project.toLowerCase()} in ${workspace.name}, with live progress.`}
        actions={<NewProjectButton />}
      />
      <ProjectsBrowser projects={projects} members={members} />
    </div>
  );
}
