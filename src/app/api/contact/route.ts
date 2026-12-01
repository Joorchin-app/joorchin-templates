import { db } from "@/db";
import { inquiries } from "@/db/schema";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim().toLowerCase() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";
    if (name.length < 2 || name.length > 120 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254 || message.length < 10 || message.length > 2000) {
      return Response.json({ error: "Please complete your name, email, and a message of at least 10 characters." }, { status: 400 });
    }
    await db.insert(inquiries).values({ name, email, message });
    return Response.json({ ok: true });
  } catch {
    return Response.json({ error: "Your message couldn't be saved. Please try again." }, { status: 500 });
  }
}
