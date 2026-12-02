"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Check, Kanban, Loader2, Sparkles } from "lucide-react";
import { completeOnboarding } from "@/app/actions";
import { INDUSTRIES, getIndustry, getTemplate } from "@/lib/templates";
import { cn, inputCls, labelCls } from "@/lib/utils";
import { Button, StatusDot } from "@/components/ui";

export function WelcomeForm() {
  const router = useRouter();
  const [pending, start] = useTransition();
  const [workspaceName, setWorkspaceName] = useState("");
  const [memberName, setMemberName] = useState("");
  const [industryKey, setIndustryKey] = useState("general");
  const [sample, setSample] = useState(true);
  const [error, setError] = useState("");
  const [detail, setDetail] = useState("");

  const industry = getIndustry(industryKey);
  const tpl = getTemplate(industry.template);

  function submit() {
    if (!memberName.trim()) {
      setError("Tell us your name so teammates know who you are.");
      return;
    }
    start(async () => {
      try {
        const res = await completeOnboarding({
          workspaceName: workspaceName || `${memberName.trim().split(" ")[0]}'s workspace`,
          memberName,
          industry: industryKey,
          sample,
        });
        if (res && "error" in res) {
          console.error("[setup] onboarding rejected by server:", res.error);
          setDetail(res.error);
          setError("Something went wrong creating your workspace. Please try again.");
          return;
        }
        router.replace(res.path);
      } catch (e) {
        console.error("[setup] could not create the workspace:", e);
        setDetail(e instanceof Error ? e.message.slice(0, 220) : String(e).slice(0, 220));
        setError("Something went wrong creating your workspace. Please try again.");
      }
    });
  }

  return (
    <div className="relative min-h-screen bg-slate-50">
      <div className="relative mx-auto grid min-h-screen w-full max-w-5xl items-center gap-12 px-5 py-12 lg:grid-cols-2">
        <div className="text-slate-900">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-500">
            <Sparkles className="h-3.5 w-3.5" /> Set up in under a minute
          </div>
          <div className="mb-5 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-slate-900 text-white">
              <Kanban className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-tight">Flowboard</span>
          </div>
          <h1 className="max-w-md text-3xl font-semibold leading-[1.15] tracking-tight sm:text-4xl">
            Project management that speaks your language.
          </h1>
          <p className="mt-4 max-w-md text-base leading-relaxed text-slate-600">
            Whether you run campaigns, construction jobs, client engagements or sprints, Flowboard adapts its
            vocabulary, workflows and templates to how your business actually works.
          </p>

          <div className="mt-8 max-w-md rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.09em] text-slate-400">
              Your workspace will use
            </p>
            <p className="mt-2 text-lg font-medium">
              <span>{industry.terms.projects}</span> <span className="text-slate-400">made of</span>{" "}
              <span>{industry.terms.tasks}</span>
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              {tpl.statuses.map((s) => (
                <span
                  key={s.name}
                  className="flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] text-slate-600"
                >
                  <StatusDot colorKey={s.color} />
                  {s.name}
                </span>
              ))}
            </div>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            submit();
          }}
          className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8"
        >
          <h2 className="text-lg font-semibold text-slate-900">Create your workspace</h2>
          <p className="mt-1 text-sm text-slate-500">You can change all of this later in Settings.</p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="w-me" className={labelCls}>
                Your name
              </label>
              <input
                id="w-me"
                autoFocus
                value={memberName}
                onChange={(e) => {
                  setMemberName(e.target.value);
                  setError("");
                }}
                placeholder="Alex Morgan"
                className={inputCls}
                maxLength={80}
              />
            </div>
            <div>
              <label htmlFor="w-name" className={labelCls}>
                Company or team
              </label>
              <input
                id="w-name"
                value={workspaceName}
                onChange={(e) => setWorkspaceName(e.target.value)}
                placeholder="Acme Inc."
                className={inputCls}
                maxLength={80}
              />
            </div>
          </div>

          <div className="mt-5">
            <span className={labelCls}>What kind of work do you do?</span>
            <div className="grid gap-2 sm:grid-cols-2">
              {INDUSTRIES.map((i) => {
                const selected = i.key === industryKey;
                return (
                  <button
                    type="button"
                    key={i.key}
                    onClick={() => setIndustryKey(i.key)}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3 text-left transition",
                      selected
                        ? "border-indigo-500 bg-indigo-50/70 ring-2 ring-indigo-500/20"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50",
                    )}
                  >
                    <span className="text-2xl">{i.emoji}</span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-semibold text-slate-900">{i.name}</span>
                      <span className="block truncate text-xs text-slate-500">{i.blurb}</span>
                    </span>
                    {selected && <Check className="h-4 w-4 shrink-0 text-indigo-600" />}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="mt-5 flex cursor-pointer items-start gap-2.5 rounded-xl bg-slate-50 p-3">
            <input
              type="checkbox"
              checked={sample}
              onChange={(e) => setSample(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
            />
            <span>
              <span className="block text-sm font-medium text-slate-800">Start with example data</span>
              <span className="block text-xs text-slate-500">
                Adds a sample {industry.terms.project.toLowerCase()} and three teammates so you can explore right away.
              </span>
            </span>
          </label>

          {error && (
            <div className="mt-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2.5">
              <p className="text-sm font-medium text-red-700">{error}</p>
              {detail && <p className="mt-1 break-words font-mono text-xs text-red-500">{detail}</p>}
            </div>
          )}

          <Button type="submit" variant="primary" disabled={pending} className="mt-6 h-11 w-full text-[15px]">
            {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
            Create workspace
            {!pending && <ArrowRight className="h-4 w-4" />}
          </Button>
        </form>
      </div>
    </div>
  );
}
