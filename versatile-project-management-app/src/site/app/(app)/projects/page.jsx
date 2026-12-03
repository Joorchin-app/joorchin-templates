import { getMembers, getProjectSummaries, requireWorkspace } from "@/site/lib/queries";
import { PageHeader } from "@/site/components/ui";
import { NewProjectButton } from "@/site/components/new-project-button";
import { ProjectsBrowser } from "./projects-browser";
const dynamic = "force-dynamic";
const metadata = { title: "Projects" };
async function ProjectsPage() {
  const workspace = await requireWorkspace();
  const [projects, members] = await Promise.all([getProjectSummaries(), getMembers()]);
  const t = workspace.terms;
  return <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
      <PageHeader
    title={t.projects}
    subtitle={`Every ${t.project.toLowerCase()} in ${workspace.name}, with live progress.`}
    actions={<NewProjectButton />}
  />
      <ProjectsBrowser projects={projects} members={members} />
    </div>;
}
export {
  ProjectsPage as default,
  dynamic,
  metadata
};
