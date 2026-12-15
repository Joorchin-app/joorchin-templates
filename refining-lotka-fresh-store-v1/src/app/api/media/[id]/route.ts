import { eq } from "drizzle-orm";
import { db } from "@/db";
import * as t from "@/db/schema";

export const dynamic = "force-dynamic";

/** Serves images stored by the local driver. */
export async function GET(_req: Request, ctx: { params: Promise<{ id: string }> }) {
  const { id } = await ctx.params;
  const rows = await db.select().from(t.media).where(eq(t.media.id, id)).limit(1);
  const row = rows[0];
  if (!row) {
    return new Response("Not found", { status: 404, headers: { "cache-control": "no-store" } });
  }
  const body = Buffer.from(row.data, "base64");
  return new Response(new Uint8Array(body), {
    status: 200,
    headers: {
      "content-type": row.mime,
      "content-length": String(body.length),
      "cache-control": "public, max-age=31536000, immutable",
    },
  });
}
