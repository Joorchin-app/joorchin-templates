"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, TriangleAlert } from "lucide-react";
import { resetWorkspace, updateWorkspace } from "@/app/actions";
import { INDUSTRIES } from "@/lib/templates";
import { cn, inputCls, labelCls } from "@/lib/utils";
import type { Terms, WorkspaceT } from "@/lib/types";
import { Button, PageHeader } from "@/components/ui";

export function SettingsForm({ workspace }: { workspace: WorkspaceT }) {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [name, setName] = useState(workspace.name);
  const [industry, setIndustry] = useState(workspace.industry);
  const [terms, setTerms] = useState<Terms>(workspace.terms);
  const [saved, setSaved] = useState(false);

  const dirty =
    name !== workspace.name ||
    industry !== workspace.industry ||
    (Object.keys(terms) as (keyof Terms)[]).some((k) => terms[k] !== workspace.terms[k]);

  function pick(key: string) {
    const i = INDUSTRIES.find((x) => x.key === key);
    if (!i) return;
    setIndustry(key);
    setTerms(i.terms);
    setSaved(false);
  }

  function setTerm(k: keyof Terms, v: string) {
    setTerms((t) => ({ ...t, [k]: v }));
    setSaved(false);
  }

  return (
    <>
      <PageHeader title="Settings" subtitle="Make Flowboard speak your business's language." />

      <form
        onSubmit={(e) => {
          e.preventDefault();
          start(async () => {
            await updateWorkspace({ name, industry, terms });
            setSaved(true);
          });
        }}
        className="space-y-6"
      >
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Workspace</h2>
          <div className="mt-4">
            <label className={labelCls} htmlFor="ws-name">
              Name
            </label>
            <input
              id="ws-name"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                setSaved(false);
              }}
              className={inputCls}
              maxLength={80}
            />
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-900">Industry vocabulary</h2>
          <p className="mt-1 text-sm text-slate-500">
            Pick a preset to rename projects and tasks throughout the app, or customise the words below.
          </p>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {INDUSTRIES.map((i) => {
              const selected = i.key === industry;
              return (
                <button
                  key={i.key}
                  type="button"
                  onClick={() => pick(i.key)}
                  className={cn(
                    "flex items-center gap-3 rounded-xl border p-3 text-left transition",
                    selected ? "border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-500/20" : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                  )}
                >
                  <span className="text-2xl">{i.emoji}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-semibold text-slate-900">{i.name}</span>
                    <span className="block truncate text-xs text-slate-500">
                      {i.terms.projects} · {i.terms.tasks}
                    </span>
                  </span>
                  {selected && <Check className="h-4 w-4 text-indigo-600" />}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            {(
              [
                ["project", "Project (singular)"],
                ["projects", "Projects (plural)"],
                ["task", "Task (singular)"],
                ["tasks", "Tasks (plural)"],
              ] as [keyof Terms, string][]
            ).map(([k, label]) => (
              <div key={k}>
                <label className={labelCls} htmlFor={`term-${k}`}>
                  {label}
                </label>
                <input id={`term-${k}`} value={terms[k]} onChange={(e) => setTerm(k, e.target.value)} className={inputCls} maxLength={30} />
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl bg-slate-50 px-4 py-3 text-sm text-slate-600">
            Preview: “Create a new <strong>{terms.project.toLowerCase() || "project"}</strong> and add{" "}
            <strong>{terms.tasks.toLowerCase() || "tasks"}</strong> to it.”
          </div>
        </section>

        <div className="flex items-center justify-end gap-3">
          {saved && !dirty && (
            <span className="inline-flex items-center gap-1 text-sm text-emerald-600">
              <Check className="h-4 w-4" /> Saved
            </span>
          )}
          <Button type="submit" variant="primary" disabled={pending || !dirty}>
            {pending && <Loader2 className="h-4 w-4 animate-spin" />} Save changes
          </Button>
        </div>
      </form>

      <section className="mt-10 rounded-2xl border border-red-200 bg-red-50/40 p-5">
        <h2 className="flex items-center gap-2 text-sm font-semibold text-red-700">
          <TriangleAlert className="h-4 w-4" /> Danger zone
        </h2>
        <p className="mt-1 text-sm text-slate-600">
          Delete everything in this workspace (all {workspace.terms.projects.toLowerCase()}, {workspace.terms.tasks.toLowerCase()}, people and
          comments) and start over with a fresh setup.
        </p>
        <Button
          variant="danger"
          className="mt-4"
          disabled={pending}
          onClick={() => {
            if (confirm("This permanently deletes ALL data in this workspace. Continue?")) {
              start(async () => {
                const res = await resetWorkspace();
                if (res && "error" in res) {
                  alert(`Could not reset the workspace:\n\n${res.error}`);
                  return;
                }
                router.replace(res.path);
              });
            }
          }}
        >
          Reset workspace
        </Button>
      </section>
    </>
  );
}
