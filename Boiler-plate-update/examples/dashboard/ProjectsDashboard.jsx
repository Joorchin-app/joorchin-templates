// Copy to src/pages/Dashboard/index.jsx (route: /dashboard). Needs the `auth` plugin and the
// `project` model from ../projects/models.json.
import { useState } from "react";
import { Navigate } from "react-router-dom";
import { useEntityList, useEntityMutation } from "@/api/hooks";
import { getAuthHeaders } from "@/api/auth";
import { SITE_ADMIN_LOGIN_PATH } from "@/api/plugins/auth";

/** @param {any} error */
const unauthorized = (error) =>
  error?.status === 401 ||
  error?.status === 403 ||
  (error instanceof Error && /\b(401|403)\b|sign in|forbidden|unauthori[sz]ed/i.test(error.message));

export default function Dashboard() {
  // Convenience only: the server decides what a session may read or write.
  const signedIn = Boolean(getAuthHeaders().Authorization);
  const { data: projects, isLoading, error, refetch } = useEntityList("project", { sort: "sortOrder", limit: 100 }, { enabled: signedIn });
  const projectsApi = useEntityMutation("project");
  const [draft, setDraft] = useState({ title: "", slug: "" });

  if (!signedIn || unauthorized(error)) return <Navigate to={SITE_ADMIN_LOGIN_PATH} replace />;
  if (isLoading) return <p>در حال بارگذاری…</p>;
  if (error) return <button className="rounded border px-3 py-1" onClick={() => refetch()}>خطا: {error.message}. تلاش دوباره</button>;

  const done = { onSuccess: () => refetch() };
  return (
    <main className="mx-auto max-w-4xl p-6" dir="rtl">
      <h1 className="mb-4 text-2xl font-bold">مدیریت پروژه‌ها</h1>
      <form
        className="mb-6 flex flex-wrap gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          projectsApi.mutate({ action: "create", data: { ...draft, published: false, sortOrder: (projects?.length ?? 0) + 1 } }, { onSuccess: () => { setDraft({ title: "", slug: "" }); refetch(); } });
        }}
      >
        <input className="rounded border px-2 py-1" placeholder="عنوان" value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} required />
        <input className="rounded border px-2 py-1" placeholder="نشانی (slug)" value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} required />
        <button className="rounded bg-primary px-3 py-1 text-primary-foreground" type="submit" disabled={projectsApi.isPending}>افزودن</button>
      </form>
      {projectsApi.isError && <p role="alert">{projectsApi.error?.message}</p>}
      {!projects?.length ? <p>هنوز پروژه‌ای ثبت نشده است.</p> : (
        <ul className="divide-y">
          {projects.map((project) => (
            <li key={String(project._id)} className="flex items-center gap-3 py-2">
              <span className="flex-1">{String(project.title)}</span>
              <label className="flex items-center gap-1">
                <input type="checkbox" checked={Boolean(project.published)} onChange={(e) => projectsApi.mutate({ action: "update", id: String(project._id), data: { published: e.target.checked } }, done)} />
                منتشر شده
              </label>
              <input className="w-16 rounded border px-1" type="number" defaultValue={Number(project.sortOrder ?? 0)} onBlur={(e) => projectsApi.mutate({ action: "update", id: String(project._id), data: { sortOrder: Number(e.target.value) } }, done)} aria-label="ترتیب" />
              <button className="rounded border border-destructive px-2 py-1 text-destructive" onClick={() => window.confirm("حذف شود؟") && projectsApi.mutate({ action: "delete", id: String(project._id) }, done)}>حذف</button>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
