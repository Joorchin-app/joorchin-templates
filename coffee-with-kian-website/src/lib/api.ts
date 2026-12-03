// Client-side mock for the former Next.js API routes (/api/leads, /api/orders,
// /api/subscribe). The database is dropped in the Vite port; submissions are
// validated locally and acknowledged with a simulated confirmation.

export type LeadInput = {
  name: string;
  email: string;
  phone?: string;
  project?: string;
  message?: string;
  estimate?: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function delay<T>(value: T, ms = 500): Promise<T> {
  return new Promise((resolve) => setTimeout(() => resolve(value), ms));
}

export async function submitLead(input: LeadInput): Promise<{ ok: true }> {
  const email = String(input.email ?? "").trim();
  if (!input.name?.trim()) throw new Error("نام لازم است");
  if (!EMAIL_RE.test(email)) throw new Error("ایمیل نامعتبر است");
  try {
    const raw = localStorage.getItem("cwk-leads");
    const arr = raw ? (JSON.parse(raw) as LeadInput[]) : [];
    arr.push({ ...input, email });
    localStorage.setItem("cwk-leads", JSON.stringify(arr));
  } catch {
    /* ignore storage errors */
  }
  return delay({ ok: true });
}

export async function submitOrder(input: {
  customerName: string;
  email: string;
  phone?: string;
  city?: string;
  fulfilment: string;
  items: Array<{ slug: string; name: string; qty: number; price: number }>;
  subtotal: number;
  shipping: number;
  total: number;
}): Promise<{ ok: true; ref: string }> {
  if (!input.customerName?.trim()) throw new Error("نام لازم است");
  if (!EMAIL_RE.test(String(input.email ?? "").trim()))
    throw new Error("ایمیل نامعتبر است");
  const ref = `CWK-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
  try {
    const raw = localStorage.getItem("cwk-orders");
    const arr = raw ? JSON.parse(raw) : [];
    arr.push({ ...input, ref, at: new Date().toISOString() });
    localStorage.setItem("cwk-orders", JSON.stringify(arr));
  } catch {
    /* ignore */
  }
  return delay({ ok: true, ref }, 600);
}

export async function subscribe(email: string): Promise<{ ok: true }> {
  if (!EMAIL_RE.test(String(email ?? "").trim()))
    throw new Error("ایمیل نامعتبر است");
  try {
    const raw = localStorage.getItem("cwk-subscribers");
    const arr = raw ? (JSON.parse(raw) as string[]) : [];
    if (!arr.includes(email)) {
      arr.push(email);
      localStorage.setItem("cwk-subscribers", JSON.stringify(arr));
    }
  } catch {
    /* ignore */
  }
  return delay({ ok: true }, 400);
}
