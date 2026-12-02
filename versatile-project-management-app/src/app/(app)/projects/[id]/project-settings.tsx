"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Loader2, Plus, Trash2 } from "lucide-react";
import {
  addLabel,
  addStatus,
  deleteLabel,
  deleteProject,
  deleteStatus,
  reorderStatuses,
  updateLabel,
  updateProject,
  updateStatus,
} from "@/app/actions";
import { COLOR_KEYS, PROJECT_ICONS, color } from "@/lib/colors";
import { cn, inputCls, labelCls } from "@/lib/utils";
import type { Category, LabelT, MemberT, ProjectStatus, ProjectT, StatusT } from "@/lib/types";
import { Button, ColorPicker, Modal } from "@/components/ui";
import { useTerms } from "@/components/terms";

type Tab = "general" | "workflow" | "labels";

function nextColor(c: string) {
  return COLOR_KEYS[(COLOR_KEYS.indexOf(c) + 1) % COLOR_KEYS.length];
}

export function ProjectSettings({
  project,
  statuses,
  labels,
  members,
  taskCounts,
  onClose,
}: {
  project: ProjectT;
  statuses: StatusT[];
  labels: LabelT[];
  members: MemberT[];
  taskCounts: Record<number, number>;
  onClose: () => void;
}) {
  const terms = useTerms();
  const [tab, setTab] = useState<Tab>("general");

  return (
    <Modal open onClose={onClose} title={`${terms.project} settings`} width="max-w-2xl">
      <div className="-mt-1 mb-5 flex gap-1 rounded-xl bg-slate-100 p-1">
        {(
          [
            ["general", "Details"],
            ["workflow", "Workflow stages"],
            ["labels", "Labels"],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => setTab(key)}
            className={cn(
              "flex-1 rounded-lg px-3 py-1.5 text-sm font-medium transition",
              tab === key ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-800",
            )}
          >
            {label}
          </button>
        ))}
      </div>
      {tab === "general" && <General project={project} members={members} onClose={onClose} />}
      {tab === "workflow" && <Workflow project={project} statuses={statuses} taskCounts={taskCounts} />}
      {tab === "labels" && <Labels project={project} labels={labels} />}
    </Modal>
  );
}

/* -------------------------------- General ------------------------------- */

function General({ project, members, onClose }: { project: ProjectT; members: MemberT[]; onClose: () => void }) {
  const router = useRouter();
  const terms = useTerms();
  const [pending, start] = useTransition();
  const [form, setForm] = useState({
    name: project.name,
    description: project.description ?? "",
    icon: project.icon,
    color: project.color,
    status: project.status,
    startDate: project.startDate ?? "",
    dueDate: project.dueDate ?? "",
    ownerId: project.ownerId ? String(project.ownerId) : "",
  });
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }));

  return (
    <div className="space-y-4">
      <div>
        <label className={labelCls}>Name</label>
        <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputCls} maxLength={100} />
      </div>
      <div>
        <label className={labelCls}>Description</label>
        <textarea value={form.description} onChange={(e) => set("description", e.target.value)} rows={2} className={inputCls} maxLength={500} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Status</label>
          <select value={form.status} onChange={(e) => set("status", e.target.value as ProjectStatus)} className={inputCls}>
            <option value="active">Active</option>
            <option value="on_hold">On hold</option>
            <option value="completed">Completed</option>
            <option value="archived">Archived</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>Owner</label>
          <select value={form.ownerId} onChange={(e) => set("ownerId", e.target.value)} className={inputCls}>
            <option value="">No owner</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className={labelCls}>Start date</label>
          <input type="date" value={form.startDate} onChange={(e) => set("startDate", e.target.value)} className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Target date</label>
          <input type="date" value={form.dueDate} onChange={(e) => set("dueDate", e.target.value)} className={inputCls} />
        </div>
      </div>
      <div>
        <label className={labelCls}>Icon</label>
        <div className="flex flex-wrap gap-1">
          {PROJECT_ICONS.map((i) => (
            <button
              key={i}
              type="button"
              onClick={() => set("icon", i)}
              className={cn(
                "flex h-9 w-9 items-center justify-center rounded-lg text-lg transition hover:bg-slate-100",
                form.icon === i && "bg-indigo-50 ring-2 ring-indigo-500",
              )}
            >
              {i}
            </button>
          ))}
        </div>
      </div>
      <div>
        <label className={labelCls}>Color</label>
        <ColorPicker value={form.color} onChange={(c) => set("color", c)} />
      </div>

      <div className="flex items-center justify-between border-t border-slate-100 pt-4">
        <Button
          variant="ghost"
          className="text-red-600 hover:bg-red-50"
          onClick={() => {
            if (confirm(`Delete "${project.name}" and all of its ${terms.tasksLower}? This can't be undone.`)) {
              start(async () => {
                await deleteProject(project.id);
                onClose();
                router.push("/projects");
              });
            }
          }}
          disabled={pending}
        >
          <Trash2 className="h-4 w-4" /> Delete {terms.projectLower}
        </Button>
        <Button
          variant="primary"
          disabled={pending || !form.name.trim()}
          onClick={() =>
            start(async () => {
              await updateProject(project.id, {
                name: form.name,
                description: form.description,
                icon: form.icon,
                color: form.color,
                status: form.status,
                startDate: form.startDate || null,
                dueDate: form.dueDate || null,
                ownerId: form.ownerId ? Number(form.ownerId) : null,
              });
              onClose();
            })
          }
        >
          {pending && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
        </Button>
      </div>
    </div>
  );
}

/* -------------------------------- Workflow ------------------------------ */

const CATEGORY_LABEL: Record<Category, string> = {
  todo: "Not started",
  active: "In progress",
  done: "Done",
};

function Workflow({ project, statuses, taskCounts }: { project: ProjectT; statuses: StatusT[]; taskCounts: Record<number, number> }) {
  const terms = useTerms();
  const [, start] = useTransition();
  const [name, setName] = useState("");

  function move(index: number, dir: -1 | 1) {
    const ids = statuses.map((s) => s.id);
    const j = index + dir;
    if (j < 0 || j >= ids.length) return;
    [ids[index], ids[j]] = [ids[j], ids[index]];
    start(async () => {
      await reorderStatuses(ids);
    });
  }

  return (
    <div>
      <p className="mb-3 text-sm text-slate-500">
        These stages become the columns of your board. Mark which stages mean a {terms.taskLower} is <strong>done</strong> so progress is tracked correctly.
      </p>
      <ul className="space-y-2">
        {statuses.map((s, i) => (
          <StatusRow
            key={s.id}
            status={s}
            count={taskCounts[s.id] ?? 0}
            canDelete={statuses.length > 1}
            canUp={i > 0}
            canDown={i < statuses.length - 1}
            onMove={(d) => move(i, d)}
          />
        ))}
      </ul>
      <form
        className="mt-3 flex gap-2"
        onSubmit={(e) => {
          e.preventDefault();
          const n = name.trim();
          if (!n) return;
          setName("");
          start(async () => {
            await addStatus(project.id, n, "slate", "active");
          });
        }}
      >
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New stage, e.g. “Waiting on client”" className={inputCls} maxLength={40} />
        <Button type="submit" variant="secondary" disabled={!name.trim()}>
          <Plus className="h-4 w-4" /> Add
        </Button>
      </form>
    </div>
  );
}

function StatusRow({
  status,
  count,
  canDelete,
  canUp,
  canDown,
  onMove,
}: {
  status: StatusT;
  count: number;
  canDelete: boolean;
  canUp: boolean;
  canDown: boolean;
  onMove: (dir: -1 | 1) => void;
}) {
  const terms = useTerms();
  const [, start] = useTransition();
  const [name, setName] = useState(status.name);
  return (
    <li className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2">
      <button
        title="Click to change color"
        onClick={() => start(async () => void (await updateStatus(status.id, { color: nextColor(status.color) })))}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg hover:bg-slate-100"
      >
        <span className={cn("h-3.5 w-3.5 rounded-full", color(status.color).dot)} />
      </button>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={() => {
          if (name.trim() && name.trim() !== status.name) start(async () => void (await updateStatus(status.id, { name })));
          else setName(status.name);
        }}
        onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
        className="h-8 min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-2 text-sm font-medium text-slate-900 hover:border-slate-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        maxLength={40}
      />
      <span className="hidden text-xs text-slate-400 sm:block">{count}</span>
      <select
        value={status.category}
        onChange={(e) => start(async () => void (await updateStatus(status.id, { category: e.target.value as Category })))}
        className="h-8 rounded-md border border-slate-200 bg-white px-2 text-xs text-slate-700 focus:border-indigo-500 focus:outline-none"
        aria-label="Stage type"
      >
        {(Object.keys(CATEGORY_LABEL) as Category[]).map((c) => (
          <option key={c} value={c}>
            {CATEGORY_LABEL[c]}
          </option>
        ))}
      </select>
      <div className="flex">
        <button disabled={!canUp} onClick={() => onMove(-1)} aria-label="Move up" className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30">
          <ArrowUp className="h-3.5 w-3.5" />
        </button>
        <button disabled={!canDown} onClick={() => onMove(1)} aria-label="Move down" className="rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 disabled:opacity-30">
          <ArrowDown className="h-3.5 w-3.5" />
        </button>
        <button
          disabled={!canDelete}
          onClick={() => {
            const msg = count
              ? `Delete "${status.name}"? Its ${count} ${count === 1 ? terms.taskLower : terms.tasksLower} will move to a neighbouring stage.`
              : `Delete "${status.name}"?`;
            if (confirm(msg)) start(async () => void (await deleteStatus(status.id)));
          }}
          aria-label="Delete stage"
          className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 disabled:opacity-30"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </li>
  );
}

/* --------------------------------- Labels ------------------------------- */

function Labels({ project, labels }: { project: ProjectT; labels: LabelT[] }) {
  const [, start] = useTransition();
  const [name, setName] = useState("");
  const [newColor, setNewColor] = useState("blue");
  return (
    <div>
      <p className="mb-3 text-sm text-slate-500">Labels help you categorise work: by type, department, client, trade, channel — whatever fits.</p>
      <ul className="space-y-2">
        {labels.length === 0 && <li className="rounded-xl border border-dashed border-slate-300 py-6 text-center text-sm text-slate-400">No labels yet.</li>}
        {labels.map((l) => (
          <LabelRow key={l.id} label={l} />
        ))}
      </ul>
      <form
        className="mt-4 space-y-3 rounded-xl bg-slate-50 p-3"
        onSubmit={(e) => {
          e.preventDefault();
          const n = name.trim();
          if (!n) return;
          setName("");
          start(async () => {
            await addLabel(project.id, n, newColor);
          });
        }}
      >
        <div className="flex gap-2">
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="New label name" className={inputCls} maxLength={30} />
          <Button type="submit" variant="secondary" disabled={!name.trim()}>
            <Plus className="h-4 w-4" /> Add
          </Button>
        </div>
        <ColorPicker value={newColor} onChange={setNewColor} />
      </form>
    </div>
  );
}

function LabelRow({ label }: { label: LabelT }) {
  const [, start] = useTransition();
  const [name, setName] = useState(label.name);
  return (
    <li className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-2">
      <button
        title="Click to change color"
        onClick={() => start(async () => void (await updateLabel(label.id, { color: nextColor(label.color) })))}
        className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg hover:bg-slate-100"
      >
        <span className={cn("h-3.5 w-3.5 rounded-full", color(label.color).dot)} />
      </button>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        onBlur={() => {
          if (name.trim() && name.trim() !== label.name) start(async () => void (await updateLabel(label.id, { name })));
          else setName(label.name);
        }}
        onKeyDown={(e) => e.key === "Enter" && (e.target as HTMLInputElement).blur()}
        className="h-8 min-w-0 flex-1 rounded-md border border-transparent bg-transparent px-2 text-sm font-medium text-slate-900 hover:border-slate-200 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
        maxLength={30}
      />
      <button
        onClick={() => confirm(`Delete label "${label.name}"?`) && start(async () => void (await deleteLabel(label.id)))}
        aria-label="Delete label"
        className="rounded p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
      >
        <Trash2 className="h-3.5 w-3.5" />
      </button>
    </li>
  );
}
