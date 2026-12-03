import { redirect } from "@/site/navigation";
import { getCurrentMember, getMembers, getProjectSummaries, getWorkspace } from "@/site/lib/queries";
import { getIndustry } from "@/site/lib/templates";
import { TermsProvider } from "@/site/components/terms";
import { AppShell } from "@/site/components/sidebar";
import { SearchPalette } from "@/site/components/search-palette";
const dynamic = "force-dynamic";
async function AppLayout({ children }) {
  const workspace = await getWorkspace();
  if (!workspace) redirect("/welcome");
  const [members, projects] = await Promise.all([getMembers(), getProjectSummaries()]);
  const current = await getCurrentMember(members, workspace.ownerId);
  return <TermsProvider terms={workspace.terms} defaultTemplate={getIndustry(workspace.industry).template}>
      <AppShell
    workspaceName={workspace.name}
    projects={projects.filter((p) => p.status === "active" || p.status === "on_hold").map((p) => ({ id: p.id, name: p.name, icon: p.icon, color: p.color }))}
    members={members}
    current={current}
  >
        {children}
      </AppShell>
      <SearchPalette />
    </TermsProvider>;
}
export {
  AppLayout as default,
  dynamic
};
