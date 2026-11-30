import Link from "next/link";
import { timeAgo } from "@/lib/dates";
import type { ActivityT, MemberT } from "@/lib/types";
import { Avatar } from "./ui";

export function ActivityFeed({
  items,
  members,
  showProject = true,
  empty = "No activity yet.",
}: {
  items: ActivityT[];
  members: MemberT[];
  showProject?: boolean;
  empty?: string;
}) {
  if (items.length === 0) return <p className="py-6 text-center text-sm text-slate-400">{empty}</p>;
  return (
    <ul className="space-y-3.5">
      {items.map((a) => {
        const actor = members.find((m) => m.id === a.actorId) ?? null;
        const href = a.taskId ? `/projects/${a.projectId}?task=${a.taskId}` : `/projects/${a.projectId}`;
        return (
          <li key={a.id} className="flex gap-3">
            <Avatar member={actor} size="md" />
            <div className="min-w-0 flex-1">
              <p className="text-sm leading-snug text-slate-700">
                <span className="font-medium text-slate-900">{actor?.name ?? "Someone"}</span> {a.message}
              </p>
              <p className="mt-0.5 flex items-center gap-1.5 text-xs text-slate-400">
                {showProject && a.projectName && (
                  <>
                    <Link href={href} className="truncate hover:text-indigo-600 hover:underline">
                      {a.projectIcon} {a.projectName}
                    </Link>
                    <span>·</span>
                  </>
                )}
                <span suppressHydrationWarning className="shrink-0">
                  {timeAgo(a.createdAt)}
                </span>
              </p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
