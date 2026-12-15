import { loginWithPassword, loginWithStaffCode, requestStaffCode, setSession } from "@/lib/auth";
import { errorResponse, json, readJson, requireField } from "@/lib/http";

export const dynamic = "force-dynamic";

interface LoginBody {
  phone?: string;
  password?: string;
  code?: string;
  action?: "login" | "request-code";
}

export async function POST(req: Request) {
  try {
    const body = await readJson<LoginBody>(req);
    const phone = requireField(body.phone, "شمارهٔ موبایل");

    if (body.action === "request-code") {
      const result = await requestStaffCode(phone);
      if (!result.ok) return json({ error: result.error }, { status: 400 });
      return json({ ok: true, sent: true });
    }

    const result = body.code
      ? await loginWithStaffCode(phone, body.code)
      : await loginWithPassword(phone, requireField(body.password, "گذرواژه"));

    if (!result.ok) {
      return json({ error: result.error, code: result.code }, { status: 401 });
    }
    await setSession(result.session);
    return json({
      ok: true,
      session: {
        sub: result.session.sub,
        name: result.session.name,
        role: result.session.role,
        mode: result.session.mode,
      },
    });
  } catch (err) {
    return errorResponse(err, "ورود ناموفق بود.");
  }
}
