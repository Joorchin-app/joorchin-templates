"use client";

import { useState } from "react";
import { cn, inputCls, labelCls } from "@/lib/utils";
import type { MemberT, Priority, StatusT } from "@/lib/types";
import { Button, Modal, PRIORITIES, PriorityIcon } from "@/components/ui";
import { useTerms } from "@/components/terms";

export function NewTaskModal({
  statuses,
  members,
  defaultStatusId,
  defaultDue,
  onCreate,
  onClose,
}: {
  statuses: StatusT[];
  members: MemberT[];
  defaultStatusId: number;
  defaultDue?: string;
  onCreate: (statusId: number, title: string, opts: { dueDate: string | null; assigneeId: number | null; priority: Priority }) => void;
  onClose: () => void;
}) {
  const terms = useTerms();
  const [title, setTitle] = useState("");
  const [statusId, setStatusId] = useState(defaultStatusId);
  const [assigneeId, setAssigneeId] = useState("");
  const [dueDate, setDueDate] = useState(defaultDue ?? "");
  const [priority, setPriority] = useState<Priority>("medium");

  function submit() {
    if (!title.trim()) return;
    onCreate(statusId, title, { dueDate: dueDate || null, assigneeId: assigneeId ? Number(assigneeId) : null, priority });
    onClose();
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={`New ${terms.taskLower}`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit} disabled={!title.trim()}>
            Create {terms.taskLower}
          </Button>
        </>
      }
    >
      <form
        className="space-y-4"
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
      >
        <div>
          <label className={labelCls}>Title</label>
          <input autoFocus value={title} onChange={(e) => setTitle(e.target.value)} className={inputCls} maxLength={300} placeholder={`What needs to be done?`} />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={labelCls}>Stage</label>
            <select value={statusId} onChange={(e) => setStatusId(Number(e.target.value))} className={inputCls}>
              {statuses.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Assignee</label>
            <select value={assigneeId} onChange={(e) => setAssigneeId(e.target.value)} className={inputCls}>
              <option value="">Unassigned</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelCls}>Due date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputCls} />
          </div>
          <div>
            <label className={labelCls}>Priority</label>
            <div className="flex gap-1">
              {PRIORITIES.map((p) => (
                <button
                  key={p.key}
                  type="button"
                  onClick={() => setPriority(p.key)}
                  title={p.label}
                  className={cn(
                    "flex h-9 flex-1 items-center justify-center rounded-lg border text-xs font-medium transition",
                    priority === p.key ? cn(p.badge, "border-current/30") : "border-slate-200 text-slate-500 hover:bg-slate-50",
                  )}
                >
                  <PriorityIcon priority={p.key} className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </form>
    </Modal>
  );
}
