import { getClient } from "./joorchin";
import { redirect } from "react-router-dom";

type Membership = {
  tokenKind: string;
  isOwner: boolean;
  capabilities?: string[];
  ownedRowsOnly?: boolean;
  memberships?: { status: string }[];
};

export async function requireStaff() {
  const { auth, backoffice } = getClient();
  if (!auth.getSession().access_token) throw redirect("/admin/login");
  try {
    const profile = await backoffice.team.myMembership() as Membership;
    if (profile.tokenKind !== "site_admin" || (!profile.isOwner && !profile.memberships?.some(m => m.status === "active"))) {
      throw redirect("/admin/login");
    }
    const user = await auth.me();
    return {
      canInitialize: profile.isOwner || (profile.capabilities?.includes("data:bulk") && !profile.ownedRowsOnly),
      name: String(user.fullName || user.name || "مدیر لوتکا"),
      phone: String(user.phone || ""),
      role: profile.isOwner ? "مالک" : "همکار",
      via: "joorchin",
    };
  } catch (error) {
    if ([401, 403].includes((error as { status?: number }).status ?? 0)) throw redirect("/admin/login");
    throw error;
  }
}


// Called only by an explicit sign-in, never by a public page, build or ordinary refresh.
export async function initializeOnLogin() {
  const { canInitialize } = await requireStaff();
  if (!canInitialize) return;
  const { addMissingRecords } = await import("./seed");
  await addMissingRecords(true);
}
