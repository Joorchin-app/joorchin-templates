import { getCurrentMember, getMemberStats, getMembers, requireWorkspace } from "@/site/lib/queries";
import { TeamView } from "./team-view";
const dynamic = "force-dynamic";
const metadata = { title: "Team" };
async function TeamPage() {
  const workspace = await requireWorkspace();
  const [members, stats] = await Promise.all([getMembers(), getMemberStats()]);
  const me = await getCurrentMember(members, workspace.ownerId);
  return <TeamView members={members} stats={stats} meId={me?.id ?? null} workspaceName={workspace.name} />;
}
export {
  TeamPage as default,
  dynamic,
  metadata
};
