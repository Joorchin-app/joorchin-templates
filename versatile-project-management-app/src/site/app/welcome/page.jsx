import { redirect } from "@/site/navigation";
import { getWorkspace } from "@/site/lib/queries";
import { WelcomeForm } from "./welcome-form";
const dynamic = "force-dynamic";
const metadata = { title: "Welcome" };
async function WelcomePage() {
  const workspace = await getWorkspace();
  if (workspace) redirect("/");
  return <WelcomeForm />;
}
export {
  WelcomePage as default,
  dynamic,
  metadata
};
