import type { Locale } from "@/lib/translations";

export type NewsletterResult = "success" | "invalid" | "error" | "unavailable";
export async function subscribeToNewsletter(email: string, locale: Locale): Promise<NewsletterResult> {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return "invalid";
  try {
    const response = await fetch("/api/newsletter", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, locale }) });
    if (response.status === 400) return "invalid";
    return response.ok ? "success" : "error";
  } catch { return "error"; }
}
