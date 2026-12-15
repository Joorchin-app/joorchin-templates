import { fail, json, mutationResponse, requireAdmin } from "@/lib/api";
import { deleteCategory, getCategory, saveCategory } from "@/lib/content";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  const { id } = await params;
  const row = await getCategory(id);
  if (!row) return fail("دسته پیدا نشد", 404);
  return json({ ok: true, data: row });
}

export async function PUT(request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  const { id } = await params;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("بدنهٔ درخواست نامعتبر است", 400);
  }
  return mutationResponse(await saveCategory({ ...body, id }));
}

export async function DELETE(_request: Request, { params }: Params) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  const { id } = await params;
  return mutationResponse(await deleteCategory(id));
}
