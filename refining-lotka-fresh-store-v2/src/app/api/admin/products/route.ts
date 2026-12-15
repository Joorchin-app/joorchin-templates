import { fail, json, mutationResponse, requireAdmin } from "@/lib/api";
import { listProducts, saveProduct } from "@/lib/content";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  const url = new URL(request.url);
  try {
    const data = await listProducts({
      includeHidden: true,
      category: url.searchParams.get("category") ?? undefined,
      q: url.searchParams.get("q") ?? undefined,
    });
    return json({ ok: true, data });
  } catch (error) {
    return fail((error as Error).message ?? "خطا در خواندن محصولات", 500);
  }
}

export async function POST(request: Request) {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return fail("بدنهٔ درخواست نامعتبر است", 400);
  }
  return mutationResponse(await saveProduct(body));
}
