// Copy to src/pages/Projects/index.jsx. Needs the `project` model from ./models.json.
import { Link } from "react-router-dom";
import { useEntityList } from "@/api/hooks";

export default function Projects() {
  const { data: projects, isLoading, error, refetch } = useEntityList("project", { sort: "sortOrder", limit: 24 });
  if (isLoading) return <p>در حال بارگذاری…</p>;
  if (error) return <button onClick={() => refetch()}>خطا: {error.message}. تلاش دوباره</button>;
  if (!projects?.length) return <p>هنوز پروژه‌ای ثبت نشده است.</p>;
  return (
    <ul className="grid gap-4 md:grid-cols-3">
      {projects.map((project) => (
        <li key={String(project._id)}>
          <Link to={`/projects/${project.slug}`}>
            <h2>{String(project.title)}</h2>
            <p>{String(project.summary ?? "")}</p>
          </Link>
        </li>
      ))}
    </ul>
  );
}
