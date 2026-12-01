import { createEntity } from "@/api/joorchin";
export async function subscribeToNewsletter(email, locale) {
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return "invalid";
  if (!import.meta.env.VITE_APP_ID) return "unavailable";
  try { await createEntity("newsletter", { email: email.trim().toLowerCase(), locale }); return "success"; }
  catch { return "error"; }
}
