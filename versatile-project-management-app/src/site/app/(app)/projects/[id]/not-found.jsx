import Link from "@/site/navigation";
import { FolderSearch } from "lucide-react";
function ProjectNotFound() {
  return <div className="mx-auto flex max-w-md flex-col items-center px-6 py-24 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
        <FolderSearch className="h-7 w-7" />
      </div>
      <h1 className="text-lg font-semibold text-slate-900">We couldn&apos;t find that</h1>
      <p className="mt-1 text-sm text-slate-500">It may have been deleted or the link is incorrect.</p>
      <Link
    href="/projects"
    className="mt-5 inline-flex h-9 items-center rounded-lg bg-indigo-600 px-4 text-sm font-medium text-white hover:bg-indigo-700"
  >
        Back to all projects
      </Link>
    </div>;
}
export {
  ProjectNotFound as default
};
