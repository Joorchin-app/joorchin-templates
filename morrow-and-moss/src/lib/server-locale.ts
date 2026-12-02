import { cookies } from "next/headers";
import type { Locale } from "@/lib/translations";

export async function readLocale(): Promise<Locale> {
  return (await cookies()).get("morrow-moss-language")?.value === "fa" ? "fa" : "en";
}
