import { searchSuggestions } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const term = new URL(request.url).searchParams.get("q") ?? "";
  if (term.trim().length < 2) {
    return Response.json({ items: [] });
  }
  const parts = await searchSuggestions(term, 6);
  return Response.json({
    items: parts.map((part) => ({
      slug: part.slug,
      name: part.name,
      brandName: part.brandName,
      categoryName: part.categoryName,
      priceCents: part.priceCents,
      imageUrl: part.imageUrl,
    })),
  });
}
