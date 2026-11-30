import type { ReactNode } from "react";
import { redirect } from "next/navigation";
import { getCurrentMember, getMembers, getProjectSummaries, getWorkspace } from "@/lib/queries";
import { getIndustry } from "@/lib/templates";
import { TermsProvider } from "@/components/terms";
import { AppShell } from "@/components/sidebar";
import { SearchPalette } from "@/components/search-palette";

export const dynamic = "force-dynamic";

export default async function AppLayout({ children }: { children: ReactNode }) {
  const workspace = await getWorkspace();
  if (!workspace) redirect("/welcome");

  const [members, projects] = await Promise.all([getMembers(), getProjectSummaries()]);
  const current = await getCurrentMember(members, workspace.ownerId);

  return (
    <TermsProvider terms={workspace.terms} defaultTemplate={getIndustry(workspace.industry).template}>
      <AppShell
        workspaceName={workspace.name}
        projects={projects
          .filter((p) => p.status === "active" || p.status === "on_hold")
          .map((p) => ({ id: p.id, name: p.name, icon: p.icon, color: p.color }))}
        members={members}
        current={current}
      >
        {children}
      </AppShell>
      <SearchPalette />
    </TermsProvider>
  );
}
