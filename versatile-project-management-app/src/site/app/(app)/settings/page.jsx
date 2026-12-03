import { requireWorkspace } from "@/site/lib/queries";
import { SettingsForm } from "./settings-form";
const dynamic = "force-dynamic";
const metadata = { title: "Settings" };
async function SettingsPage() {
  const workspace = await requireWorkspace();
  return <div className="mx-auto w-full max-w-3xl px-4 py-6 sm:px-8 sm:py-8">
      <SettingsForm workspace={workspace} />
    </div>;
}
export {
  SettingsPage as default,
  dynamic,
  metadata
};
