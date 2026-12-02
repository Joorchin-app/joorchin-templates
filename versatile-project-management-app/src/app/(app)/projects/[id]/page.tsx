import { notFound } from "next/navigation";
import { getMembers, getProjectData, getRecentActivity } from "@/lib/queries";
import { ProjectView } from "./project-view";

export const dynamic = "force-dynamic";

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const projectId = Number(id);
  if (!Number.isInteger(projectId) || projectId <= 0) notFound();

  const [data, members, activity] = await Promise.all([
    getProjectData(projectId),
    getMembers(),
    getRecentActivity(30, projectId),
  ]);
  if (!data) notFound();

  return (
    <ProjectView
      project={data.project}
      statuses={data.statuses}
      labels={data.labels}
      tasks={data.tasks}
      members={members}
      activity={activity}
    />
  );
}
