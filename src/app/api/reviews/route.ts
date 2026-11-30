import { db } from "@/db";
import { parts, reviews } from "@/db/schema";
import { eq } from "drizzle-orm";
import { revalidatePath } from "next/cache";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as {
    partId?: number;
    author?: string;
    rating?: number;
    title?: string;
    body?: string;
    slug?: string;
  };

  const partId = Number(body.partId);
  const author = (body.author ?? "").trim();
  const title = (body.title ?? "").trim();
  const text = (body.body ?? "").trim();
  const rating = Math.min(5, Math.max(1, Number(body.rating ?? 5)));

  if (!partId || author.length < 2 || text.length < 12) {
    return Response.json(
      { ok: false, error: "نام خود را بنویسید و حداقل یک جمله توضیح اضافه کنید." },
      { status: 400 },
    );
  }

  const part = await db
    .select({ id: parts.id, slug: parts.slug })
    .from(parts)
    .where(eq(parts.id, partId))
    .limit(1);
  if (part.length === 0) {
    return Response.json({ ok: false, error: "این قطعه پیدا نشد." }, { status: 404 });
  }

  await db.insert(reviews).values({
    partId,
    author: author.slice(0, 96),
    rating,
    title: title.slice(0, 160) || "Verified purchase",
    body: text.slice(0, 2000),
  });

  const [existing] = await db
    .select({ rating: parts.rating, reviewCount: parts.reviewCount })
    .from(parts)
    .where(eq(parts.id, partId));

  const newCount = (existing?.reviewCount ?? 0) + 1;
  const blended =
    Math.round((((existing?.rating ?? 0) * (existing?.reviewCount ?? 0) + rating) / newCount) * 10) /
    10;

  await db
    .update(parts)
    .set({ reviewCount: newCount, rating: Math.min(5, blended) })
    .where(eq(parts.id, partId));

  if (body.slug) revalidatePath(`/parts/${body.slug}`);

  return Response.json({ ok: true, message: "ممنون — نظر شما منتشر شد." });
}
