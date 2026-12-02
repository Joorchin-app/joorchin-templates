"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { CornerDownLeft, FolderKanban, Search, SquareCheck } from "lucide-react";
import { searchAll } from "@/app/actions";
import { color } from "@/lib/colors";
import { cn } from "@/lib/utils";
import { useTerms } from "./terms";

type Results = Awaited<ReturnType<typeof searchAll>>;
const EMPTY: Results = { projects: [], tasks: [] };

export const OPEN_SEARCH_EVENT = "pm:open-search";

export function SearchPalette() {
  const router = useRouter();
  const terms = useTerms();
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const [results, setResults] = useState<Results>(EMPTY);
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
      if (e.key === "Escape") setOpen(false);
    };
    const onOpen = () => setOpen(true);
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_SEARCH_EVENT, onOpen);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_SEARCH_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const term = q.trim();
    if (!term) return;
    let cancelled = false;
    const t = setTimeout(() => {
      searchAll(term).then((r) => {
        if (!cancelled) setResults(r);
      });
    }, 150);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [q, open]);

  const shown = q.trim() ? results : EMPTY;
  const items = [
    ...shown.projects.map((p) => ({
      key: `p${p.id}`,
      href: `/projects/${p.id}`,
      title: p.name,
      sub: terms.project,
      icon: p.icon,
      color: p.color,
      kind: "project" as const,
    })),
    ...shown.tasks.map((t) => ({
      key: `t${t.id}`,
      href: `/projects/${t.projectId}?task=${t.id}`,
      title: t.title,
      sub: t.projectName,
      icon: "",
      color: t.projectColor,
      kind: "task" as const,
    })),
  ];

  function close() {
    setOpen(false);
    setQ("");
    setActive(0);
    setResults(EMPTY);
  }

  function go(href: string) {
    close();
    router.push(href);
  }

  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[70] flex items-start justify-center px-4 pt-[12vh]">
      <div onClick={close} className="animate-fade absolute inset-0 bg-slate-900/40 backdrop-blur-[2px]" />
      <div className="animate-pop relative w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl ring-1 ring-slate-900/5">
        <div className="flex items-center gap-3 border-b border-slate-100 px-4">
          <Search className="h-4 w-4 text-slate-400" />
          <input
            ref={inputRef}
            autoFocus
            value={q}
            onChange={(e) => {
              setQ(e.target.value);
              setActive(0);
            }}
            onKeyDown={(e) => {
              if (e.key === "ArrowDown") {
                e.preventDefault();
                setActive((a) => Math.min(a + 1, items.length - 1));
              } else if (e.key === "ArrowUp") {
                e.preventDefault();
                setActive((a) => Math.max(a - 1, 0));
              } else if (e.key === "Enter" && items[active]) {
                go(items[active].href);
              }
            }}
            placeholder={`Search ${terms.projectsLower} and ${terms.tasksLower}…`}
            className="h-12 flex-1 bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
          />
          <kbd className="rounded border border-slate-200 px-1.5 py-0.5 text-[10px] font-medium text-slate-400">ESC</kbd>
        </div>
        <div className="max-h-80 overflow-y-auto p-2">
          {!q.trim() && (
            <p className="px-3 py-8 text-center text-sm text-slate-400">
              Type to search across all your {terms.projectsLower} and {terms.tasksLower}.
            </p>
          )}
          {q.trim() && items.length === 0 && (
            <p className="px-3 py-8 text-center text-sm text-slate-400">No matches for “{q.trim()}”.</p>
          )}
          {items.map((item, i) => (
            <button
              key={item.key}
              onMouseEnter={() => setActive(i)}
              onClick={() => go(item.href)}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg px-3 py-2 text-left",
                i === active ? "bg-indigo-50" : "hover:bg-slate-50",
              )}
            >
              <span className={cn("flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-sm", color(item.color).soft)}>
                {item.kind === "project" ? item.icon || <FolderKanban className="h-4 w-4" /> : <SquareCheck className={cn("h-4 w-4", color(item.color).text)} />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-slate-900">{item.title}</span>
                <span className="block truncate text-xs text-slate-500">{item.sub}</span>
              </span>
              {i === active && <CornerDownLeft className="h-3.5 w-3.5 text-slate-400" />}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
