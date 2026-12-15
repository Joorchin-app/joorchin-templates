import { getSession } from "@/lib/auth";
import { joorchinMode } from "@/lib/joorchin";
import { errorResponse, json } from "@/lib/http";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await getSession();
    const mode = joorchinMode();
    return json({
      authenticated: Boolean(session),
      mode: mode.enabled ? "joorchin" : "local",
      session: session
        ? { sub: session.sub, name: session.name, role: session.role, exp: session.exp }
        : null,
    });
  } catch (err) {
    return errorResponse(err, "نشانی مدیر بررسی نشد.");
  }
}
