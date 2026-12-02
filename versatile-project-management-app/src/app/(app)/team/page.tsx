import { getCurrentMember, getMemberStats, getMembers, requireWorkspace } from "@/lib/queries";
import { TeamView } from "./team-view";

export const dynamic = "force-dynamic";
export const metadata = { title: "Team" };

export default async function TeamPage() {
  const workspace = await requireWorkspace();
  const [members, stats] = await Promise.all([getMembers(), getMemberStats()]);
  const me = await getCurrentMember(members, workspace.ownerId);
  return <TeamView members={members} stats={stats} meId={me?.id ?? null} workspaceName={workspace.name} />;
}
