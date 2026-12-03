import { notFound } from "@/site/navigation";
import { getMembers, getProjectData, getRecentActivity } from "@/site/lib/queries";
import { ProjectView } from "./project-view";
const dynamic = "force-dynamic";
async function ProjectPage({ params }) {
  const { id } = await params;
  const projectId = id;
  if (!projectId) notFound();
  const [data, members, activity] = await Promise.all([
    getProjectData(projectId),
    getMembers(),
    getRecentActivity(30, projectId)
  ]);
  if (!data) notFound();
  return <ProjectView
    project={data.project}
    statuses={data.statuses}
    labels={data.labels}
    tasks={data.tasks}
    members={members}
    activity={activity}
  />;
}
export {
  ProjectPage as default,
  dynamic
};
