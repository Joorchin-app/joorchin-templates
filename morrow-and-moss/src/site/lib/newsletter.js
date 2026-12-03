import {saveSubscriber} from "@/site/services";
export async function subscribeToNewsletter(email, locale) { if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "invalid"; if (!import.meta.env.VITE_APP_ID) return "unavailable"; try {await saveSubscriber(email,locale);return "success";} catch {return "error";} }

