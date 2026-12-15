import { json } from "@/lib/api";
import { getSessionUser } from "@/lib/auth";
import { backendInfo } from "@/lib/api";

export async function GET() {
  const user = await getSessionUser();
  return json({
    ok: true,
    data: {
      user: user
        ? { name: user.name, phone: user.phone, role: user.role, via: user.via }
        : null,
      ...backendInfo(),
    },
  });
}
