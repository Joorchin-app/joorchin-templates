import { db } from "@/db";
import { supportTickets } from "@/db/schema";

export const dynamic = "force-dynamic";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    name?: string;
    email?: string;
    topic?: string;
    vehicle?: string;
    message?: string;
  };

  const name = (body.name ?? "").trim();
  const email = (body.email ?? "").trim().toLowerCase();
  const message = (body.message ?? "").trim();

  if (name.length < 2 || !EMAIL.test(email) || message.length < 10) {
    return Response.json(
      { ok: false, error: "نام، ایمیل معتبر و کمی بیشتر توضیح بنویسید." },
      { status: 400 },
    );
  }

  const [ticket] = await db
    .insert(supportTickets)
    .values({
      name: name.slice(0, 120),
      email,
      topic: (body.topic ?? "general").slice(0, 96),
      vehicle: (body.vehicle ?? "").slice(0, 160),
      message: message.slice(0, 4000),
    })
    .returning();

  return Response.json({
    ok: true,
    message: `درخواست شماره ${1000 + ticket.id} ثبت شد — در یک ساعت کاری، از ۷ صبح تا ۷ عصر، پاسخ می‌دهیم.`,
  });
}
