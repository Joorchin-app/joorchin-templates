import { NextResponse } from "next/server";

import { getLocale } from "@/i18n/server";
import { getMenu } from "@/lib/queries";

export const dynamic = "force-dynamic";

export async function GET() {
  const locale = await getLocale();
  const { menu, live } = await getMenu(locale);
  const itemCount = menu.reduce((sum, section) => sum + section.items.length, 0);
  return NextResponse.json({
    ok: true,
    locale,
    source: live ? "database" : "static",
    sections: menu.length,
    items: itemCount,
    menu,
  });
}
