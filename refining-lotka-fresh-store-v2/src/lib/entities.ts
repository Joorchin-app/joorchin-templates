import { configured, getClient } from "./joorchin";

export type Row = Record<string, unknown>;

export function recordId(row: Row) {
  const id = row._id ?? row.id;
  if (typeof id !== "string" || !id) throw new Error("شناسهٔ رکورد موجود نیست.");
  return id;
}

export async function listRows(model: string, sort?: string) {
  if (!configured) {
    const { default: seed } = await import("../../joorchin/seed.json");
    const samples: Record<string, Row[]> = seed;
    const source = samples[model] ?? [];
    const rows: Row[] = source.map(row => ({
      ...row, id: `preview-${model}-${row.slug ?? row.key}`,
    }));
    if (sort === "sortOrder") rows.sort((a, b) => Number(a.sortOrder) - Number(b.sortOrder));
    return rows;
  }
  const rows: Row[] = [];
  const entity = getClient().entities[model];
  const size = 100;
  for (;;) {
    const page = await entity.list(sort, size, rows.length);
    if (!Array.isArray(page)) throw new Error("پاسخ جورچین معتبر نیست.");
    rows.push(...page);
    if (page.length < size) return rows;
  }
}

export async function upsert(model: string, field: string, data: Row) {
  const entity = getClient().entities[model];
  const [existing] = await entity.filter({ [field]: data[field] }, undefined, 1);
  return existing ? entity.update(recordId(existing), data) : entity.create(data);
}

export async function uploadPhoto(file: File) {
  const asset = await getClient().backoffice.media.uploadAsset(file, file.name);
  return "asset:" + asset.permalink;
}

export async function sendMessage(input: Row) {
  const name = String(input.name ?? "").trim();
  const body = String(input.message ?? "").trim();
  if (!name || !body) throw new Error("نام و پیام الزامی است.");
  const phone = String(input.phone ?? "").trim();
  if (phone) {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 8 || digits.length > 15) throw new Error("شمارهٔ تماس معتبر وارد کنید.");
  }
  return getClient().site.plugin("forms").action("messages", {
    method: "POST",
    body: {
      name, body, phone: input.phone || undefined, email: input.email || undefined,
      subject: input.subject, replyChannel: input.phone ? "phone" : input.email ? "email" : "none",
    },
  });
}

export function inbox() {
  return getClient().backoffice.plugin("forms").records("message");
}

export async function listMessages() {
  const rows: Row[] = [];
  const messages = inbox();
  for (;;) {
    const page = await messages.list({ sort: "-created_at", limit: 100, skip: rows.length });
    rows.push(...page);
    if (page.length < 100) break;
  }
  return rows.map(row => ({
    id: recordId(row), name: String(row.name ?? ""), email: String(row.email ?? ""),
    phone: String(row.phone ?? ""), message: String(row.body ?? ""),
    subject: String(row.subject ?? ""), createdAt: String(row.created_at ?? ""),
  }));
}
