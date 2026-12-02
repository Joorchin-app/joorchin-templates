import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { db } from "@/db";
import { reviews, products } from "@/db/schema";
import { eq } from "drizzle-orm";

export const dynamic = "force-dynamic";

export async function POST(req: Request) {
  const body = await req.json();
  const productId = Number(body.productId);
  const rating = Number(body.rating);
  const author = String(body.author ?? "").trim();
  const title = String(body.title ?? "").trim();
  const text = String(body.body ?? "").trim();

  if (!productId || !rating || rating < 1 || rating > 5) {
    return NextResponse.json({ error: "Choose a rating between 1 and 5." }, { status: 400 });
  }
  if (author.length < 2) return NextResponse.json({ error: "Add your name." }, { status: 400 });
  if (title.length < 3) return NextResponse.json({ error: "Add a short headline." }, { status: 400 });
  if (text.length < 15) {
    return NextResponse.json({ error: "Tell us a little more (15 characters minimum)." }, { status: 400 });
  }

  const [review] = await db
    .insert(reviews)
    .values({
      productId,
      author,
      location: String(body.location ?? "").trim() || "United States",
      rating,
      title,
      body: text,
      fit: body.fit ? String(body.fit) : null,
      verified: Boolean(body.verified),
      helpful: 0,
    })
    .returning();

  const product = await db.select().from(products).where(eq(products.id, productId)).limit(1);
  if (product[0]) revalidatePath(`/product/${product[0].slug}`);

  return NextResponse.json({ ok: true, review });
}
