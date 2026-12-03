import type { Locale } from "@/lib/translations";

export type NewsletterResult = "success" | "invalid" | "error" | "unavailable";

/**
 * Client-side newsletter signup. In the original Next.js app this posted to
 * /api/newsletter (which persisted to PostgreSQL). As a static Vite SPA there
 * is no backend, so we validate locally and simulate a successful subscribe,
 * persisting the email to localStorage so the behaviour is preserved.
 */
export async function subscribeToNewsletter(email: string, _locale: Locale): Promise<NewsletterResult> {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return "invalid";
  try {
    const key = "morrow-moss-newsletter";
    const raw = localStorage.getItem(key);
    const list: string[] = raw ? JSON.parse(raw) : [];
    if (!list.includes(email)) list.push(email);
    localStorage.setItem(key, JSON.stringify(list));
    return "success";
  } catch {
    return "error";
  }
}
