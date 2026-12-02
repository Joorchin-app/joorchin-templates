"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { Terms } from "@/lib/types";

type Ctx = { terms: Terms; defaultTemplate: string };

const defaults: Ctx = {
  terms: { project: "Project", projects: "Projects", task: "Task", tasks: "Tasks" },
  defaultTemplate: "blank",
};

const TermsContext = createContext<Ctx>(defaults);

export function TermsProvider({
  terms,
  defaultTemplate,
  children,
}: {
  terms: Terms;
  defaultTemplate: string;
  children: ReactNode;
}) {
  return <TermsContext.Provider value={{ terms, defaultTemplate }}>{children}</TermsContext.Provider>;
}

/** Workspace vocabulary, e.g. "Campaign" / "Deliverable" instead of "Project" / "Task". */
export function useTerms() {
  const { terms: t, defaultTemplate } = useContext(TermsContext);
  return {
    ...t,
    projectLower: t.project.toLowerCase(),
    projectsLower: t.projects.toLowerCase(),
    taskLower: t.task.toLowerCase(),
    tasksLower: t.tasks.toLowerCase(),
    defaultTemplate,
  };
}
