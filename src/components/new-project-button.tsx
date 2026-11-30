"use client";

import { useState, useTransition, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { Check, Loader2, Plus } from "lucide-react";
import { createProject } from "@/app/actions";
import { PROJECT_ICONS } from "@/lib/colors";
import { TEMPLATES, getTemplate } from "@/lib/templates";
import { cn, inputCls, labelCls } from "@/lib/utils";
import { Button, ColorPicker, Modal, StatusDot } from "./ui";
import { useTerms } from "./terms";

export function NewProjectButton({
  variant = "primary",
  size = "md",
  className,
  children,
}: {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md";
  className?: string;
  children?: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const terms = useTerms();
  return (
    <>
      <Button variant={variant} size={size} className={className} onClick={() => setOpen(true)}>
        {children ?? (
          <>
            <Plus className="h-4 w-4" /> New {terms.projectLower}
          </>
        )}
      </Button>
      {open && <NewProjectModal onClose={() => setOpen(false)} />}
    </>
  );
}

function NewProjectModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const terms = useTerms();
  const [pending, start] = useTransition();
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [templateKey, setTemplateKey] = useState(terms.defaultTemplate);
  const [colorOverride, setColorOverride] = useState<string | null>(null);
  const [iconOverride, setIconOverride] = useState<string | null>(null);
  const [dueDate, setDueDate] = useState("");
  const [withTasks, setWithTasks] = useState(false);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState("");

  const tpl = getTemplate(templateKey);
  const color = colorOverride ?? tpl.color;
  const icon = iconOverride ?? tpl.icon;

  function submit() {
    if (!name.trim()) {
      setError(`Give your ${terms.projectLower} a name`);
      return;
    }
    start(async () => {
      try {
        const res = await createProject({
          name,
          description,
          templateKey,
          color,
          icon,
          dueDate: dueDate || null,
          withTasks,
        });
        if (res && "error" in res) {
          console.error("[project] rejected by server:", res.error);
          setDetail(res.error);
          setError("Something went wrong. Please try again.");
          return;
        }
        onClose();
        router.push(`/projects/${res.id}`);
      } catch (e) {
        console.error("[project] could not create it:", e);
        setDetail(e instanceof Error ? e.message.slice(0, 220) : String(e).slice(0, 220));
        setError("Something went wrong. Please try again.");
      }
    });
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={`New ${terms.projectLower}`}
      description="Pick a starting workflow. You can rename or change every stage later."
      width="max-w-2xl"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="primary" onClick={submit} disabled={pending}>
            {pending && <Loader2 className="h-4 w-4 animate-spin" />} Create {terms.projectLower}
          </Button>
        </>
      }
    >
      <form
        onSubmit={(e) => {
          e.preventDefault();
          submit();
        }}
        className="space-y-5"
      >
        <div>
          <label className={labelCls} htmlFor="np-name">
            Name
          </label>
          <input
            id="np-name"
            autoFocus
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setError("");
            }}
            placeholder={`e.g. ${tpl.key === "blank" ? "Quarterly planning" : tpl.name}`}
            className={inputCls}
            maxLength={100}
          />
          {error && (
            <div className="mt-1.5 rounded-lg border border-red-200 bg-red-50 px-2.5 py-2">
              <p className="text-xs font-medium text-red-700">{error}</p>
              {detail && <p className="mt-0.5 break-words font-mono text-[11px] text-red-500">{detail}</p>}
            </div>
          )}
        </div>

        <div>
          <span className={labelCls}>Workflow template</span>
          <div className="grid gap-2 sm:grid-cols-2">
            {TEMPLATES.map((t) => {
              const selected = t.key === templateKey;
              return (
                <button
                  key={t.key}
                  type="button"
                  onClick={() => setTemplateKey(t.key)}
                  className={cn(
                    "relative rounded-xl border p-3 text-left transition",
                    selected
                      ? "border-indigo-500 bg-indigo-50/60 ring-2 ring-indigo-500/20"
                      : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50",
                  )}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-lg">{t.icon}</span>
                    <span className="text-sm font-semibold text-slate-900">{t.name}</span>
                    {selected && <Check className="ml-auto h-4 w-4 text-indigo-600" />}
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-500">{t.description}</p>
                  <div className="mt-2 flex items-center gap-1">
                    {t.statuses.map((s) => (
                      <StatusDot key={s.name} colorKey={s.color} className="h-1.5 w-5 rounded-full" />
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="mt-2 text-xs text-slate-500">
            Stages: {tpl.statuses.map((s) => s.name).join(" → ")}
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="sm:col-span-2">
            <label className={labelCls} htmlFor="np-desc">
              Description <span className="font-normal normal-case text-slate-400">(optional)</span>
            </label>
            <textarea
              id="np-desc"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className={inputCls}
              maxLength={500}
              placeholder="What is this about?"
            />
          </div>
          <div>
            <label className={labelCls} htmlFor="np-due">
              Target date
            </label>
            <input id="np-due" type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} className={inputCls} />
          </div>
          <div>
            <span className={labelCls}>Icon</span>
            <div className="flex flex-wrap gap-1">
              {PROJECT_ICONS.slice(0, 10).map((i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setIconOverride(i)}
                  className={cn(
                    "flex h-8 w-8 items-center justify-center rounded-lg text-base transition hover:bg-slate-100",
                    icon === i && "bg-indigo-50 ring-2 ring-indigo-500",
                  )}
                >
                  {i}
                </button>
              ))}
            </div>
          </div>
          <div className="sm:col-span-2">
            <span className={labelCls}>Color</span>
            <ColorPicker value={color} onChange={setColorOverride} />
          </div>
        </div>

        <label className="flex cursor-pointer items-start gap-2.5 rounded-xl border border-slate-200 bg-slate-50 p-3">
          <input
            type="checkbox"
            checked={withTasks}
            onChange={(e) => setWithTasks(e.target.checked)}
            className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <span>
            <span className="block text-sm font-medium text-slate-800">Add example {terms.tasksLower}</span>
            <span className="block text-xs text-slate-500">
              Fill the board with a few realistic {terms.tasksLower} so you can see how it works.
            </span>
          </span>
        </label>
      </form>
    </Modal>
  );
}
