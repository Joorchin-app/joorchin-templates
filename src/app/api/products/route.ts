import { getProducts } from "@/lib/store";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    return Response.json({ products: await getProducts() });
  } catch (error) {
    console.error("Catalog unavailable", error);
    return Response.json({ error: "The market is temporarily unavailable. Please try again." }, { status: 503 });
  }
}
