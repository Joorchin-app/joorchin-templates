import { mkdir, writeFile } from "fs/promises";
import path from "path";
import { randomBytes } from "crypto";
import { fail, json, requireAdmin } from "@/lib/api";

export const dynamic = "force-dynamic";

const ALLOWED: Record<string, string> = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
  "image/avif": "avif",
  "image/svg+xml": "svg",
};
const MAX_BYTES = 6 * 1024 * 1024;

/**
 * Stores an uploaded image under /public/uploads and returns its public URL.
 * The Joorchin media API (`backoffice.media.uploadAsset`) is used instead when
 * a staff session carries a Joorchin token.
 */
export async function POST(request: Request) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return fail("درخواست باید multipart/form-data باشد", 400);
  }

  const file = form.get("file");
  if (!(file instanceof File)) return fail("فایلی ارسال نشده است", 400);
  if (!ALLOWED[file.type]) return fail("فرمت فایل پشتیبانی نمی‌شود", 415);
  if (file.size > MAX_BYTES) return fail("حجم فایل از ۶ مگابایت بیشتر است", 413);

  const ext = ALLOWED[file.type];
  const name = `${Date.now()}-${randomBytes(6).toString("hex")}.${ext}`;
  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));

  return json({ ok: true, data: { url: `/uploads/${name}` } });
}
