"use client";

import { useState, useTransition } from "react";
import { Loader2, Mail, Pencil, Plus, Trash2 } from "lucide-react";
import { createMember, deleteMember, updateMember } from "@/app/actions";
import { COLOR_KEYS } from "@/lib/colors";
import { inputCls, labelCls } from "@/lib/utils";
import type { MemberT } from "@/lib/types";
import { Avatar, Button, ColorPicker, Modal, PageHeader } from "@/components/ui";
import { useTerms } from "@/components/terms";

type Stats = Record<number, { open: number; overdue: number; done: number }>;

export function TeamView({
  members,
  stats,
  meId,
  workspaceName,
}: {
  members: MemberT[];
  stats: Stats;
  meId: number | null;
  workspaceName: string;
}) {
  const terms = useTerms();
  const [editing, setEditing] = useState<MemberT | "new" | null>(null);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-8 sm:py-8">
      <PageHeader
        title="Team"
        subtitle={`Everyone in ${workspaceName}. Assign ${terms.tasksLower} and see who has capacity.`}
        actions={
          <Button variant="primary" onClick={() => setEditing("new")}>
            <Plus className="h-4 w-4" /> Add person
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {members.map((m) => {
          const s = stats[m.id] ?? { open: 0, overdue: 0, done: 0 };
          return (
            <div key={m.id} className="group relative rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
              <button
                onClick={() => setEditing(m)}
                aria-label={`Edit ${m.name}`}
                className="absolute right-3 top-3 rounded-lg p-1.5 text-slate-300 opacity-0 transition hover:bg-slate-100 hover:text-slate-700 focus:opacity-100 group-hover:opacity-100"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <div className="flex items-center gap-3.5">
                <Avatar member={m} size="xl" />
                <div className="min-w-0">
                  <p className="flex items-center gap-2 truncate font-semibold text-slate-900">
                    {m.name}
                    {m.id === meId && <span className="rounded bg-indigo-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-indigo-600">You</span>}
                  </p>
                  <p className="truncate text-sm text-slate-500">{m.title || "Team member"}</p>
                  {m.email && (
                    <p className="mt-0.5 flex items-center gap-1 truncate text-xs text-slate-400">
                      <Mail className="h-3 w-3" /> {m.email}
                    </p>
                  )}
                </div>
              </div>
              <div className="mt-5 grid grid-cols-3 divide-x divide-slate-100 rounded-xl bg-slate-50 py-2.5 text-center">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{s.open}</p>
                  <p className="text-[11px] text-slate-500">Open</p>
                </div>
                <div>
                  <p className={s.overdue ? "text-lg font-semibold text-red-600" : "text-lg font-semibold text-slate-900"}>{s.overdue}</p>
                  <p className="text-[11px] text-slate-500">Overdue</p>
                </div>
                <div>
                  <p className="text-lg font-semibold text-emerald-600">{s.done}</p>
                  <p className="text-[11px] text-slate-500">Done</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {editing && <MemberModal member={editing === "new" ? null : editing} count={members.length} onClose={() => setEditing(null)} />}
    </div>
  );
}

function MemberModal({ member, count, onClose }: { member: MemberT | null; count: number; onClose: () => void }) {
  const [pending, start] = useTransition();
  const [name, setName] = useState(member?.name ?? "");
  const [title, setTitle] = useState(member?.title ?? "");
  const [email, setEmail] = useState(member?.email ?? "");
  const [colorKey, setColorKey] = useState(member?.color ?? COLOR_KEYS[Math.floor(Math.random() * COLOR_KEYS.length)]);
  const [error, setError] = useState("");

  function save() {
    if (!name.trim()) {
      setError("Name is required");
      return;
    }
    start(async () => {
      if (member) await updateMember(member.id, { name, title, email, color: colorKey });
      else await createMember({ name, title, email, color: colorKey });
      onClose();
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={member ? "Edit person" : "Add person"}
      footer={
        <>
          {member && count > 1 && (
            <Button
              variant="ghost"
              className="mr-auto text-red-600 hover:bg-red-50"
              disabled={pending}
              onClick={() => {
                if (confirm(`Remove ${member.name}? Their assigned work becomes unassigned.`)) {
                  start(async () => {
                    await deleteMember(member.id);
                    onClose();
                  });
                }
              }}
            >
              <Trash2 className="h-4 w-4" /> Remove
            </Button>
          )}
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={save} disabled={pending}>
            {pending && <Loader2 className="h-4 w-4 animate-spin" />} {member ? "Save" : "Add person"}
          </Button>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          save();
        }}
      >
        <div className="flex items-center gap-4">
          <Avatar member={{ name: name || "?", color: colorKey }} size="xl" />
          <div className="flex-1">
            <label className={labelCls}>Full name</label>
            <input autoFocus value={name} onChange={(e) => { setName(e.target.value); setError(""); }} className={inputCls} maxLength={80} />
            {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Role / title</label>
            <input value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} placeholder="e.g. Site manager" maxLength={80} />
          </div>
          <div>
            <label className={labelCls}>Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} className={inputCls} placeholder="name@company.com" maxLength={120} />
          </div>
        </div>
        <div>
          <label className={labelCls}>Avatar color</label>
          <ColorPicker value={colorKey} onChange={setColorKey} />
        </div>
      </form>
    </Modal>
  );
}
