import { mutationResponse, requireAdmin } from "@/lib/api";

export const dynamic = "force-dynamic";

/** Public contact form — anyone may post. */
export async function POST(request: Request) {
  let body: { name?: string; phone?: string; email?: string; message?: string };
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "بدنهٔ درخواست نامعتبر است" }, { status: 400 });
  }

  const { saveInquiry } = await import("@/lib/content");
  return mutationResponse(
    await saveInquiry({
      name: (body.name ?? "").trim(),
      phone: (body.phone ?? "").trim(),
      email: (body.email ?? "").trim(),
      message: (body.message ?? "").trim(),
    }),
  );
}

/** Staff-only inbox. */
export async function GET() {
  const guard = await requireAdmin();
  if ("response" in guard) return guard.response;
  const { listInquiries } = await import("@/lib/content");
  return Response.json({ ok: true, data: await listInquiries() });
}
