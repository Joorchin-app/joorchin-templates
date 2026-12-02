"use client";

import { useEffect, useState, useTransition } from "react";
import {
  CalendarDays,
  CheckCircle2,
  Circle,
  Flag,
  Loader2,
  Plus,
  Tag,
  Trash2,
  User,
  X,
} from "lucide-react";
import { addComment, deleteComment, loadTaskExtras } from "@/app/actions";
import { color } from "@/lib/colors";
import { timeAgo } from "@/lib/dates";
import { cn } from "@/lib/utils";
import { type TaskActions } from "@/lib/task-ops";
import type { ActivityT, CommentT, LabelT, MemberT, Priority, StatusT, TaskT } from "@/lib/types";
import { Avatar, PRIORITIES, PriorityIcon, ProgressBar } from "@/components/ui";
import { ActivityFeed } from "@/components/activity-feed";
import { useTerms } from "@/components/terms";

const selectCls =
  "h-8 w-full rounded-lg border border-transparent bg-transparent px-2 text-sm text-slate-800 transition hover:border-slate-200 hover:bg-slate-50 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20";

function Prop({ icon: Icon, label, children }: { icon: typeof User; label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] items-start gap-2 py-1">
      <div className="flex h-8 items-center gap-2 text-[13px] text-slate-500">
        <Icon className="h-4 w-4" /> {label}
      </div>
      <div className="min-w-0">{children}</div>
    </div>
  );
}

export function TaskDrawer({
  task,
  statuses,
  labels,
  members,
  actions,
  onClose,
}: {
  task: TaskT;
  statuses: StatusT[];
  labels: LabelT[];
  members: MemberT[];
  actions: TaskActions;
  onClose: () => void;
}) {
  const terms = useTerms();
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description ?? "");
  const [extras, setExtras] = useState<{ comments: CommentT[]; activity: ActivityT[] } | null>(null);
  const [tab, setTab] = useState<"comments" | "activity">("comments");
  const [comment, setComment] = useState("");
  const [subtask, setSubtask] = useState("");
  const [posting, startPosting] = useTransition();

  const status = statuses.find((s) => s.id === task.statusId);
  const isDone = status?.category === "done";
  const subDone = task.subtasks.filter((s) => s.done).length;

  useEffect(() => {
    let off = false;
    loadTaskExtras(task.id).then((r) => {
      if (!off) setExtras(r);
    });
    return () => {
      off = true;
    };
  }, [task.id]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  function saveTitle() {
    const t = title.trim();
    if (!t) setTitle(task.title);
    else if (t !== task.title) actions.patch(task.id, { title: t });
  }

  function saveDescription() {
    if (description.trim() !== (task.description ?? "").trim()) actions.patch(task.id, { description });
  }

  function toggleLabel(id: number) {
    const next = task.labelIds.includes(id) ? task.labelIds.filter((x) => x !== id) : [...task.labelIds, id];
    actions.patch(task.id, { labelIds: next });
  }

  function postComment() {
    const body = comment.trim();
    if (!body) return;
    setComment("");
    startPosting(async () => {
      const list = await addComment(task.id, body);
      setExtras((e) => ({ comments: list, activity: e?.activity ?? [] }));
    });
  }

  return (
    <div className="fixed inset-0 z-50">
      <div onClick={onClose} className="animate-fade absolute inset-0 bg-slate-900/30 backdrop-blur-[1px]" />
      <aside
        role="dialog"
        aria-label={`${terms.task} details`}
        className="animate-slide-in absolute inset-y-0 right-0 flex w-full flex-col bg-white shadow-2xl sm:max-w-xl"
      >
        {/* Header */}
        <div className="flex items-center gap-2 border-b border-slate-100 px-4 py-3">
          <button
            onClick={() => actions.toggleDone(task.id)}
            className={cn(
              "inline-flex h-8 items-center gap-1.5 rounded-lg px-3 text-[13px] font-medium transition",
              isDone
                ? "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200 hover:bg-emerald-100"
                : "border border-slate-300 text-slate-700 hover:bg-slate-50",
            )}
          >
            {isDone ? <CheckCircle2 className="h-4 w-4" /> : <Circle className="h-4 w-4" />}
            {isDone ? "Completed" : "Mark complete"}
          </button>
          <span className="text-xs text-slate-400">#{task.id}</span>
          <div className="ml-auto flex items-center gap-1">
            <button
              onClick={() => {
                if (confirm(`Delete this ${terms.taskLower}? This can't be undone.`)) {
                  actions.remove(task.id);
                  onClose();
                }
              }}
              aria-label={`Delete ${terms.taskLower}`}
              className="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600"
            >
              <Trash2 className="h-4 w-4" />
            </button>
            <button
              onClick={onClose}
              aria-label="Close"
              className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="scroll-thin min-h-0 flex-1 overflow-y-auto px-5 py-5">
          <textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            onBlur={saveTitle}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                (e.target as HTMLTextAreaElement).blur();
              }
            }}
            rows={1}
            aria-label={`${terms.task} title`}
            className="field-sizing-content w-full resize-none rounded-lg border border-transparent px-2 py-1 text-xl font-semibold leading-snug text-slate-900 transition hover:border-slate-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />

          <div className="mt-3">
            <Prop icon={Circle} label="Stage">
              <div className="relative">
                <span className={cn("pointer-events-none absolute left-2.5 top-3 h-2 w-2 rounded-full", color(status?.color ?? "slate").dot)} />
                <select
                  value={task.statusId}
                  onChange={(e) => actions.patch(task.id, { statusId: Number(e.target.value) })}
                  className={cn(selectCls, "pl-7 font-medium")}
                >
                  {statuses.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name}
                    </option>
                  ))}
                </select>
              </div>
            </Prop>
            <Prop icon={User} label="Assignee">
              <div className="flex items-center gap-1">
                <select
                  value={task.assigneeId ?? ""}
                  onChange={(e) => actions.patch(task.id, { assigneeId: e.target.value ? Number(e.target.value) : null })}
                  className={selectCls}
                >
                  <option value="">Unassigned</option>
                  {members.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
            </Prop>
            <Prop icon={Flag} label="Priority">
              <div className="flex flex-wrap gap-1">
                {PRIORITIES.map((p) => (
                  <button
                    key={p.key}
                    onClick={() => actions.patch(task.id, { priority: p.key as Priority })}
                    className={cn(
                      "inline-flex h-8 items-center gap-1.5 rounded-lg px-2.5 text-[13px] font-medium transition",
                      task.priority === p.key
                        ? cn(p.badge, "ring-1 ring-inset ring-current/20")
                        : "text-slate-500 hover:bg-slate-100",
                    )}
                  >
                    <PriorityIcon priority={p.key} />
                    {p.label}
                  </button>
                ))}
              </div>
            </Prop>
            <Prop icon={CalendarDays} label="Start date">
              <input
                type="date"
                value={task.startDate ?? ""}
                onChange={(e) => actions.patch(task.id, { startDate: e.target.value || null })}
                className={selectCls}
              />
            </Prop>
            <Prop icon={CalendarDays} label="Due date">
              <input
                type="date"
                value={task.dueDate ?? ""}
                onChange={(e) => actions.patch(task.id, { dueDate: e.target.value || null })}
                className={selectCls}
              />
            </Prop>
            <Prop icon={Tag} label="Labels">
              <div className="flex flex-wrap gap-1.5 py-1">
                {labels.length === 0 && <span className="text-[13px] text-slate-400">No labels yet — add some in settings.</span>}
                {labels.map((l) => {
                  const on = task.labelIds.includes(l.id);
                  return (
                    <button
                      key={l.id}
                      onClick={() => toggleLabel(l.id)}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-2 py-0.5 text-xs font-medium ring-1 ring-inset transition",
                        on ? color(l.color).badge : "bg-white text-slate-400 ring-slate-200 hover:text-slate-600",
                      )}
                    >
                      {on ? <span className={cn("h-1.5 w-1.5 rounded-full", color(l.color).dot)} /> : <Plus className="h-3 w-3" />}
                      {l.name}
                    </button>
                  );
                })}
              </div>
            </Prop>
          </div>

          {/* Description */}
          <div className="mt-5">
            <h3 className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-500">Description</h3>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              onBlur={saveDescription}
              rows={3}
              placeholder="Add details, links or notes…"
              className="field-sizing-content min-h-24 w-full resize-none rounded-lg border border-slate-200 bg-slate-50/50 px-3 py-2 text-sm leading-relaxed text-slate-800 placeholder:text-slate-400 transition hover:border-slate-300 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          {/* Subtasks */}
          <div className="mt-6">
            <div className="mb-2 flex items-center justify-between">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">Checklist</h3>
              {task.subtasks.length > 0 && (
                <span className="text-xs text-slate-500">
                  {subDone}/{task.subtasks.length}
                </span>
              )}
            </div>
            {task.subtasks.length > 0 && <ProgressBar value={subDone} total={task.subtasks.length} className="mb-2" />}
            <ul>
              {task.subtasks.map((s) => (
                <li key={s.id} className="group flex items-center gap-2.5 rounded-lg px-1 py-1 hover:bg-slate-50">
                  <button
                    onClick={() => actions.toggleSubtask(task.id, s.id, !s.done)}
                    aria-label={s.done ? "Mark as not done" : "Mark as done"}
                    className={cn("shrink-0", s.done ? "text-emerald-500" : "text-slate-300 hover:text-emerald-500")}
                  >
                    {s.done ? <CheckCircle2 className="h-[18px] w-[18px]" /> : <Circle className="h-[18px] w-[18px]" />}
                  </button>
                  <span className={cn("flex-1 text-sm", s.done ? "text-slate-400 line-through" : "text-slate-800")}>{s.title}</span>
                  <button
                    onClick={() => actions.removeSubtask(task.id, s.id)}
                    aria-label="Remove item"
                    className="rounded p-1 text-slate-300 opacity-0 transition hover:bg-red-50 hover:text-red-600 focus:opacity-100 group-hover:opacity-100"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </li>
              ))}
            </ul>
            <form
              className="mt-1 flex items-center gap-2.5 px-1"
              onSubmit={(e) => {
                e.preventDefault();
                const t = subtask.trim();
                if (!t) return;
                actions.addSubtask(task.id, t);
                setSubtask("");
              }}
            >
              <Plus className="h-[18px] w-[18px] shrink-0 text-slate-300" />
              <input
                value={subtask}
                onChange={(e) => setSubtask(e.target.value)}
                placeholder="Add a checklist item…"
                maxLength={300}
                className="h-8 flex-1 bg-transparent text-sm placeholder:text-slate-400 focus:outline-none"
              />
            </form>
          </div>

          {/* Comments & activity */}
          <div className="mt-7">
            <div className="mb-3 flex gap-4 border-b border-slate-200">
              {(["comments", "activity"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setTab(t);
                    if (t === "activity") loadTaskExtras(task.id).then(setExtras);
                  }}
                  className={cn(
                    "-mb-px border-b-2 pb-2 text-sm font-medium capitalize transition",
                    tab === t ? "border-indigo-600 text-indigo-700" : "border-transparent text-slate-500 hover:text-slate-800",
                  )}
                >
                  {t}
                  {t === "comments" && extras ? ` (${extras.comments.length})` : ""}
                </button>
              ))}
            </div>

            {!extras && (
              <div className="flex justify-center py-6 text-slate-400">
                <Loader2 className="h-4 w-4 animate-spin" />
              </div>
            )}

            {extras && tab === "comments" && (
              <div className="space-y-4">
                {extras.comments.length === 0 && <p className="py-2 text-sm text-slate-400">No comments yet. Start the conversation.</p>}
                {extras.comments.map((c) => {
                  const author = members.find((m) => m.id === c.authorId) ?? null;
                  return (
                    <div key={c.id} className="group flex gap-3">
                      <Avatar member={author} size="md" />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-baseline gap-2">
                          <span className="text-sm font-medium text-slate-900">{author?.name ?? "Former member"}</span>
                          <span suppressHydrationWarning className="text-xs text-slate-400">
                            {timeAgo(c.createdAt)}
                          </span>
                          <button
                            onClick={() =>
                              startPosting(async () => {
                                const list = await deleteComment(c.id, task.id);
                                setExtras((e) => ({ comments: list, activity: e?.activity ?? [] }));
                              })
                            }
                            className="ml-auto text-xs text-slate-300 opacity-0 transition hover:text-red-600 focus:opacity-100 group-hover:opacity-100"
                          >
                            Delete
                          </button>
                        </div>
                        <p className="mt-0.5 whitespace-pre-wrap break-words text-sm leading-relaxed text-slate-700">{c.body}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {extras && tab === "activity" && (
              <ActivityFeed items={extras.activity} members={members} showProject={false} empty="No activity yet." />
            )}
          </div>
        </div>

        {/* Composer */}
        {tab === "comments" && (
          <div className="border-t border-slate-100 bg-slate-50/70 px-4 py-3">
            <div className="rounded-xl border border-slate-300 bg-white shadow-sm focus-within:border-indigo-500 focus-within:ring-2 focus-within:ring-indigo-500/20">
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) postComment();
                }}
                rows={2}
                placeholder="Write a comment…"
                className="w-full resize-none bg-transparent px-3 pt-2.5 text-sm placeholder:text-slate-400 focus:outline-none"
              />
              <div className="flex items-center justify-between px-2 pb-2">
                <span className="pl-1 text-[11px] text-slate-400">⌘/Ctrl + Enter to send</span>
                <button
                  onClick={postComment}
                  disabled={!comment.trim() || posting}
                  className="inline-flex h-7 items-center rounded-lg bg-indigo-600 px-3 text-xs font-medium text-white transition hover:bg-indigo-700 disabled:opacity-40"
                >
                  Comment
                </button>
              </div>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
