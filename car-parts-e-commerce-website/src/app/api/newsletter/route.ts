import { db } from "@/db";
import { newsletterSubscribers } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { email?: string; source?: string };
  const email = (body.email ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) {
    return Response.json({ ok: false, error: "نشانی ایمیل معتبر وارد کنید." }, { status: 400 });
  }

  await db
    .insert(newsletterSubscribers)
    .values({ email, source: body.source ?? "footer" })
    .onConflictDoNothing();

  return Response.json({
    ok: true,
    message: "در فهرست قرار گرفتید — قیمت‌های تعاونی هر سه‌شنبه ارسال می‌شود.",
  });
}
