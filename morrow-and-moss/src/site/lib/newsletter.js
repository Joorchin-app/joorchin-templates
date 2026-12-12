import { APP_ID } from "@/api/joorchin";
import {saveSubscriber} from "@/site/services";
export async function subscribeToNewsletter(email, locale) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "invalid"; if (!APP_ID) return "unavailable"; try {await saveSubscriber(email,locale);return "success";} catch {return "error";} }

