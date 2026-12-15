import { randomUUID } from "crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";
import { createJoorchinClient, joorchinEnabled } from "@/lib/joorchin";
import { errorResponse, json, requireAdmin } from "@/lib/http";

export const dynamic = "force-dynamic";

const MAX_BYTES = 6 * 1024 * 1024;
const ALLOWED = ["image/jpeg", "image/png", "image/webp", "image/gif", "image/avif"];

/**
 * Uploads an image.
 *  - Joorchin mode → `client.backoffice.media.uploadAsset`, returns the hosted
 *    permalink served by the Joorchin asset route.
 *  - Local mode    → stored in PostgreSQL and served from /api/media/:id.
 */
export async function POST(req: Request) {
  try {
    await requireAdmin();
    const form = await req.formData();
    const file = form.get("file");
    const alt = typeof form.get("alt") === "string" ? (form.get("alt") as string) : "";
    if (!(file instanceof File)) {
      return json({ error: "فایلی انتخاب نشده است." }, { status: 400 });
    }
    if (!ALLOWED.includes(file.type)) {
      return json({ error: "فرمت تصویر پشتیبانی نمی‌شود." }, { status: 400 });
    }
    if (file.size > MAX_BYTES) {
      return json({ error: "حجم تصویر باید کمتر از ۶ مگابایت باشد." }, { status: 400 });
    }

    if (joorchinEnabled) {
      const client = createJoorchinClient();
      if (!client) return json({ error: "پیکربندی جورچین ناقص است." }, { status: 500 });
      const asset = await client.backoffice.media.uploadAsset(file, alt || file.name);
      return json({ url: asset.url, permalink: asset.permalink, mode: "joorchin" });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const id = randomUUID();
    await db.insert(t.media).values({
      id,
      mime: file.type,
      alt: alt || file.name,
      data: buffer.toString("base64"),
    });
    return json({ url: `/api/media/${id}`, id, mode: "local" }, { status: 201 });
  } catch (err) {
    return errorResponse(err, "تصویر بارگذاری نشد.");
  }
}

export async function DELETE(req: Request) {
  try {
    await requireAdmin();
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    if (!id) return json({ error: "شناسه الزامی است." }, { status: 400 });
    if (joorchinEnabled) {
      const client = createJoorchinClient();
      await client?.backoffice.media.deleteAsset(id);
      return json({ ok: true });
    }
    await db.delete(t.media).where(eq(t.media.id, id));
    return json({ ok: true });
  } catch (err) {
    return errorResponse(err, "تصویر حذف نشد.");
  }
}
