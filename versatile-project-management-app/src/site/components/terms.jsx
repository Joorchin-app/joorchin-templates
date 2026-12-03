"use client";
import { createContext, useContext } from "react";
const defaults = {
  terms: { project: "Project", projects: "Projects", task: "Task", tasks: "Tasks" },
  defaultTemplate: "blank"
};
const TermsContext = createContext(defaults);
function TermsProvider({
  terms,
  defaultTemplate,
  children
}) {
  return <TermsContext.Provider value={{ terms, defaultTemplate }}>{children}</TermsContext.Provider>;
}
function useTerms() {
  const { terms: t, defaultTemplate } = useContext(TermsContext);
  return {
    ...t,
    projectLower: t.project.toLowerCase(),
    projectsLower: t.projects.toLowerCase(),
    taskLower: t.task.toLowerCase(),
    tasksLower: t.tasks.toLowerCase(),
    defaultTemplate
  };
}
export {
  TermsProvider,
  useTerms
};
