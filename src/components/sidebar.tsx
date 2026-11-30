"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Check,
  ChevronsUpDown,
  FolderKanban,
  LayoutDashboard,
  ListChecks,
  Menu,
  Search,
  Settings,
  Users,
  X,
} from "lucide-react";
import { switchMember } from "@/app/actions";
import { color } from "@/lib/colors";
import { cn } from "@/lib/utils";
import type { MemberT } from "@/lib/types";
import { Avatar } from "./ui";
import { useTerms } from "./terms";
import { NewProjectButton } from "./new-project-button";
import { OPEN_SEARCH_EVENT } from "./search-palette";

type SidebarProject = { id: number; name: string; icon: string; color: string };

export function AppShell({
  workspaceName,
  projects,
  members,
  current,
  children,
}: {
  workspaceName: string;
  projects: SidebarProject[];
  members: MemberT[];
  current: MemberT | null;
  children: React.ReactNode;
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Close the mobile drawer whenever the route changes (adjusting state during render).
  const pathname = usePathname();
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setMobileOpen(false);
  }

  return (
    <div className="flex min-h-screen">
      {/* Desktop sidebar */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 lg:block">
        <SidebarContent
          workspaceName={workspaceName}
          projects={projects}
          members={members}
          current={current}
          onNavigate={() => {}}
        />
      </aside>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div onClick={() => setMobileOpen(false)} className="animate-fade absolute inset-0 bg-slate-900/50" />
          <div className="animate-slide-left absolute inset-y-0 left-0 w-72 max-w-[85vw]">
            <SidebarContent
              workspaceName={workspaceName}
              projects={projects}
              members={members}
              current={current}
              onNavigate={() => setMobileOpen(false)}
              onClose={() => setMobileOpen(false)}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Mobile top bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur lg:hidden">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="-ml-1.5 rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            <Menu className="h-5 w-5" />
          </button>
          <span className="truncate text-sm font-semibold text-slate-900">{workspaceName}</span>
          <button
            onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}
            aria-label="Search"
            className="ml-auto rounded-lg p-2 text-slate-600 hover:bg-slate-100"
          >
            <Search className="h-5 w-5" />
          </button>
        </header>
        <main className="min-w-0 flex-1">{children}</main>
      </div>
    </div>
  );
}

function SidebarContent({
  workspaceName,
  projects,
  members,
  current,
  onNavigate,
  onClose,
}: {
  workspaceName: string;
  projects: SidebarProject[];
  members: MemberT[];
  current: MemberT | null;
  onNavigate: () => void;
  onClose?: () => void;
}) {
  const pathname = usePathname();
  const terms = useTerms();
  const nav = [
    { href: "/", label: "Dashboard", icon: LayoutDashboard, exact: true },
    { href: "/projects", label: terms.projects, icon: FolderKanban },
    { href: "/tasks", label: terms.tasks, icon: ListChecks },
    { href: "/team", label: "Team", icon: Users },
    { href: "/settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex h-full flex-col border-r border-slate-200 bg-white text-slate-600">
      <div className="flex h-14 items-center gap-2.5 px-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-900 text-sm font-bold text-white">
          {workspaceName.trim().charAt(0).toUpperCase() || "F"}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-semibold text-slate-900">{workspaceName}</p>
          <p className="text-[11px] text-slate-400">Flowboard</p>
        </div>
        {onClose && (
          <button onClick={onClose} aria-label="Close menu" className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800">
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="px-3 pb-2 pt-1">
        <button
          onClick={() => {
            onNavigate();
            window.dispatchEvent(new Event(OPEN_SEARCH_EVENT));
          }}
          className="flex h-9 w-full items-center gap-2 rounded-md border border-slate-200 bg-slate-50 px-3 text-sm text-slate-500 transition hover:bg-white hover:text-slate-800"
        >
          <Search className="h-4 w-4" />
          <span className="flex-1 text-left">Search…</span>
          <kbd className="rounded border border-slate-200 bg-white px-1.5 text-[10px] text-slate-400">⌘K</kbd>
        </button>
      </div>

      <nav className="space-y-0.5 px-3">
        {nav.map((item) => {
          const active = item.exact ? pathname === item.href : pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onNavigate}
              className={cn(
                "flex h-9 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition",
                active
                  ? "bg-slate-100 font-medium text-slate-900"
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
              )}
            >
              <item.icon className={cn("h-4 w-4", active ? "text-slate-900" : "text-slate-400")} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-5 flex items-center justify-between px-6">
        <span className="text-[10px] font-semibold uppercase tracking-[0.09em] text-slate-400">
          Active {terms.projectsLower}
        </span>
      </div>
      <div className="scroll-thin mt-1 min-h-0 flex-1 space-y-0.5 overflow-y-auto px-3">
        {projects.length === 0 && <p className="px-3 py-2 text-xs text-slate-500">Nothing here yet.</p>}
        {projects.map((p) => {
          const active = pathname === `/projects/${p.id}`;
          return (
            <Link
              key={p.id}
              href={`/projects/${p.id}`}
              onClick={onNavigate}
              className={cn(
                "flex h-8 items-center gap-2.5 rounded-lg px-3 text-[13px] transition",
                active ? "bg-slate-100 font-medium text-slate-900" : "text-slate-500 hover:bg-slate-50 hover:text-slate-800",
              )}
            >
              <span className={cn("h-2 w-2 shrink-0 rounded-full", color(p.color).dot)} />
              <span className="truncate">{p.name}</span>
            </Link>
          );
        })}
        <div className="pt-2">
          <NewProjectButton
            variant="ghost"
            size="sm"
            className="w-full justify-start px-3! text-slate-500! hover:bg-slate-100! hover:text-slate-800!"
          />
        </div>
      </div>

      <UserSwitcher members={members} current={current} />
    </div>
  );
}

function UserSwitcher({ members, current }: { members: MemberT[]; current: MemberT | null }) {
  const [open, setOpen] = useState(false);
  const [, start] = useTransition();
  if (!current) return null;
  return (
    <div className="relative border-t border-slate-200 p-3">
      {open && (
        <>
          <div className="fixed inset-0 z-10" onClick={() => setOpen(false)} />
          <div className="animate-pop absolute inset-x-3 bottom-full z-20 mb-1 max-h-64 overflow-y-auto rounded-xl bg-white p-1.5 text-slate-800 shadow-2xl ring-1 ring-slate-900/10">
            <p className="px-2.5 pb-1 pt-1.5 text-[11px] font-semibold uppercase tracking-wide text-slate-400">Switch person</p>
            {members.map((m) => (
              <button
                key={m.id}
                onClick={() => {
                  setOpen(false);
                  start(async () => {
                    await switchMember(m.id);
                  });
                }}
                className="flex w-full items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm hover:bg-slate-100"
              >
                <Avatar member={m} size="sm" />
                <span className="flex-1 truncate">{m.name}</span>
                {m.id === current.id && <Check className="h-4 w-4 text-indigo-600" />}
              </button>
            ))}
          </div>
        </>
      )}
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-2.5 rounded-md px-2 py-1.5 text-left transition hover:bg-slate-100"
      >
        <Avatar member={current} size="md" />
        <span className="min-w-0 flex-1">
          <span className="block truncate text-sm font-medium text-slate-900">{current.name}</span>
          <span className="block truncate text-[11px] text-slate-500">{current.title ?? "Team member"}</span>
        </span>
        <ChevronsUpDown className="h-4 w-4 text-slate-400" />
      </button>
    </div>
  );
}
