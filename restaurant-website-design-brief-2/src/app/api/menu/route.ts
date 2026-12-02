import { NextResponse } from "next/server";

import { getMenu } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const { menu, live } = await getMenu();
  const itemCount = menu.reduce((sum, section) => sum + section.items.length, 0);
  return NextResponse.json({ ok: true, source: live ? "database" : "static", sections: menu.length, items: itemCount, menu });
}
