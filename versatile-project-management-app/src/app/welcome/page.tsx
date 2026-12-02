import { redirect } from "next/navigation";
import { getWorkspace } from "@/lib/queries";
import { WelcomeForm } from "./welcome-form";

export const dynamic = "force-dynamic";

export const metadata = { title: "Welcome" };

export default async function WelcomePage() {
  const workspace = await getWorkspace();
  if (workspace) redirect("/");
  return <WelcomeForm />;
}
