// Copy to src/pages/Projects/[slug].jsx. Mounts /projects/:slug and survives a direct reload.
import { useParams } from "react-router-dom";
import { useEntityList } from "@/api/hooks";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { data, isLoading, error } = useEntityList("project", { filter: { slug }, limit: 1 }, { enabled: Boolean(slug) });
  if (isLoading) return <p>در حال بارگذاری…</p>;
  if (error) return <p>خطا: {error.message}</p>;
  const project = data?.[0];
  if (!project) return <p>پروژه پیدا نشد.</p>;
  return (
    <article>
      <h1>{String(project.title)}</h1>
      <p>{String(project.summary ?? "")}</p>
    </article>
  );
}
