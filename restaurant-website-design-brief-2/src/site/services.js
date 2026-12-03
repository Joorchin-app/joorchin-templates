import { createEntity } from "@/api/joorchin";
export const setupMessage = "Connect this template to a Joorchin app before submitting. / ابتدا برنامه را در جورچین راه‌اندازی کنید.";
export const commerceMessage = "Checkout is unavailable: configure ecommerce products, payment and delivery, then map the catalog IDs. No order or payment has been created. / پرداخت هنوز راه‌اندازی نشده است؛ سفارشی ثبت نشد.";
export function requireIdentity() { if (!import.meta.env.VITE_APP_ID) throw new Error(setupMessage); }
export async function saveInquiry(input) { requireIdentity(); const data = { name: String(input.name ?? input.fullName ?? input.customerName ?? "Visitor").slice(0,120), email: String(input.email ?? "").slice(0,254), phone: String(input.phone ?? "").slice(0,40), message: String(input.message ?? input.body ?? input.goal ?? input.project ?? "Contact request").slice(0,2000), details: JSON.stringify(input).slice(0,6000) }; return createEntity("inquiry", data); }
export async function saveSubscriber(email, source="website") { requireIdentity(); if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("Enter a valid email address."); return createEntity("subscriber", {email:email.trim().toLowerCase().slice(0,254), source:String(source).slice(0,120)}); }

