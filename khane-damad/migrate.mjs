import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import { createClient } from "@joorchin/client-sdk";

const SRC = {
  appId: "6b0a745489e398cd994e689e",
  serverUrl: "https://api.jooorchin.ir",
  token: process.env.SRC_TOKEN || "",
};

const DST = {
  appId: "6b18f194c637bf5a2139fad2",
  serverUrl: "https://api.joorchin.ai",
  token: process.env.DST_TOKEN || "",
};

const idOf = (r) =>
  r && typeof r === "object" ? String(r._id ?? r.id ?? "") : String(r ?? "");
const extractRows = (res) =>
  Array.isArray(res) ? res : res?.items ?? res?.data ?? res?.records ?? [];

function unwrapRow(row) {
  if (row && typeof row.data === "object" && row.data !== null && !Array.isArray(row.data)) {
    return { ...row, ...row.data };
  }
  return row ?? {};
}

function pickDefined(obj) {
  return Object.fromEntries(
    Object.entries(obj).filter(([, v]) => v !== undefined && v !== null),
  );
}

function toReviewPayload(raw) {
  const row = unwrapRow(raw);
  return pickDefined({
    name: row.name ?? row.author ?? row.customerName ?? row.reviewerName,
    rating: row.rating !== undefined ? Number(row.rating) : 5,
    service: row.service ?? row.serviceName,
    text: row.text ?? row.comment ?? row.content ?? row.body,
    date: row.date,
    active: row.active ?? true,
  });
}

function toPortfolioPayload(raw) {
  const row = unwrapRow(raw);
  return pickDefined({
    title: row.title,
    category: row.category,
    image: row.image ?? row.src,
    alt: row.alt,
    width: row.width !== undefined ? Number(row.width) : undefined,
    height: row.height !== undefined ? Number(row.height) : undefined,
    sortOrder: row.sortOrder !== undefined ? Number(row.sortOrder) : undefined,
    active: row.active ?? true,
  });
}

function toSchedulePayload(raw, resource, service) {
  const row = unwrapRow(raw);
  return pickDefined({
    resource,
    service,
    weekday: Number(row.weekday),
    startTime: row.startTime,
    endTime: row.endTime,
    slotIntervalMinutes:
      row.slotIntervalMinutes !== undefined ? Number(row.slotIntervalMinutes) : undefined,
    effectiveFrom: row.effectiveFrom,
    effectiveUntil: row.effectiveUntil,
    active: row.active ?? true,
  });
}

async function listRecords(client, entity) {
  if (entity.startsWith("booking")) {
    try {
      return extractRows(
        await client.backoffice.plugin("bookings").records(entity).list({ limit: 500 }),
      ).map(unwrapRow);
    } catch (e) {
      if (![403, 404].includes(Number(e?.status ?? e?.response?.status ?? 0))) throw e;
    }
  }
  return extractRows(await client.entities[entity].list(undefined, 500)).map(unwrapRow);
}

async function createRecord(client, entity, body) {
  if (entity.startsWith("booking")) {
    try {
      return await client.backoffice.plugin("bookings").records(entity).create(body);
    } catch (e) {
      if (![403, 404].includes(Number(e?.status ?? e?.response?.status ?? 0))) throw e;
    }
  }
  return await client.entities[entity].create(body);
}

async function ensureStaffAuth(client, label, { method = "otp", phoneEnv, passwordEnv, hasToken = false } = {}, rl) {
  if (hasToken) return;
  try {
    await client.auth.me();
    return;
  } catch {
    // Not authenticated yet — fall through to login
  }
  const phone = (process.env[phoneEnv] || (await rl.question(`[${label}] Staff phone: `))).trim();
  if (method === "password") {
    const password = (
      process.env[passwordEnv] ||
      (await rl.question(`[${label}] Password (leave empty for OTP): `))
    ).trim();
    if (password) {
      try {
        await client.auth.loginStaffWithPassword(phone, password);
        return;
      } catch (err) {
        const code = err?.data?.error?.code ?? err?.code;
        if (code !== "PASSWORD_NOT_SET") throw err;
        console.warn(`[${label}] App staff password not set; trying Joorchin platform account login...`);
        try {
          const res = await client.platform.auth.loginWithPassword(phone, password);
          if (res?.token) {
            client.auth.setToken(res.token, false);
            return;
          }
        } catch (platformErr) {
          console.warn(
            `[${label}] Platform password login failed (${platformErr?.message || platformErr}); falling back to OTP.`,
          );
        }
      }
    }
  }
  await client.auth.requestStaffOtp(phone);
  const code = (await rl.question(`[${label}] OTP code: `)).trim();
  await client.auth.loginStaffViaPhoneOtp(phone, code);
}

async function main() {
  const rl = readline.createInterface({ input, output });
  const src = createClient(SRC);
  const dst = createClient(DST);

  await ensureStaffAuth(src, "OLD (jooorchin.ir)", { method: process.env.SRC_PASSWORD ? "password" : "otp", phoneEnv: "SRC_PHONE", passwordEnv: "SRC_PASSWORD", hasToken: Boolean(SRC.token) }, rl);
  await ensureStaffAuth(dst, "NEW (joorchin.ai)", { method: "password", phoneEnv: "DST_PHONE", passwordEnv: "DST_PASSWORD", hasToken: Boolean(DST.token) }, rl);
  rl.close();

  // 1. Migrate review
  const srcReviews = await listRecords(src, "review");
  const dstReviews = await listRecords(dst, "review");
  let reviewCount = 0;
  for (const r of srcReviews) {
    const payload = toReviewPayload(r);
    const exists = dstReviews.some((d) => d.name === payload.name && d.text === payload.text);
    if (exists) continue;
    await createRecord(dst, "review", payload);
    reviewCount++;
  }
  console.log(
    `Migrated reviews: ${reviewCount} new (skipped ${srcReviews.length - reviewCount} existing)`,
  );

  // 2. Migrate portfolio (keeps existing image field as-is)
  const srcPortfolio = await listRecords(src, "portfolio");
  const dstPortfolio = await listRecords(dst, "portfolio");
  let portfolioCount = 0;
  for (const p of srcPortfolio) {
    const payload = toPortfolioPayload(p);
    const exists = dstPortfolio.some(
      (d) => d.title === payload.title && d.category === payload.category,
    );
    if (exists) continue;
    await createRecord(dst, "portfolio", payload);
    portfolioCount++;
  }
  console.log(
    `Migrated portfolio: ${portfolioCount} new (skipped ${srcPortfolio.length - portfolioCount} existing)`,
  );

  // 3. Migrate booking_schedule with resource & service ID remapping
  const [srcRes, dstRes, srcSvc, dstSvc, srcSched, dstSched] = await Promise.all([
    listRecords(src, "booking_resource"),
    listRecords(dst, "booking_resource"),
    listRecords(src, "booking_service"),
    listRecords(dst, "booking_service"),
    listRecords(src, "booking_schedule"),
    listRecords(dst, "booking_schedule"),
  ]);

  const resMap = new Map();
  for (const s of srcRes) {
    const match = dstRes.find((d) => d.name === s.name);
    if (match) resMap.set(idOf(s), idOf(match));
  }

  const svcMap = new Map();
  for (const s of srcSvc) {
    const match = dstSvc.find((d) => (s.slug && d.slug === s.slug) || d.name === s.name);
    if (match) svcMap.set(idOf(s), idOf(match));
  }

  let schedCount = 0;
  let schedSkipped = 0;
  for (const sc of srcSched) {
    const newResource = resMap.get(idOf(sc.resource));
    const newService = sc.service ? svcMap.get(idOf(sc.service)) : undefined;
    if (!newResource || (sc.service && !newService)) {
      console.warn("Skipping schedule (unmapped resource/service):", sc);
      schedSkipped++;
      continue;
    }
    const exists = dstSched.some(
      (d) =>
        idOf(d.resource) === newResource &&
        idOf(d.service) === String(newService ?? "") &&
        Number(d.weekday) === Number(sc.weekday) &&
        d.startTime === sc.startTime &&
        d.endTime === sc.endTime,
    );
    if (exists) {
      schedSkipped++;
      continue;
    }
    await createRecord(dst, "booking_schedule", toSchedulePayload(sc, newResource, newService));
    schedCount++;
  }
  console.log(`Migrated booking_schedule: ${schedCount} new (skipped ${schedSkipped})`);
}

main().catch((err) => {
  const cfg = err?.cause?.config;
  if (cfg) {
    console.error(`Failed request: ${String(cfg.method || "").toUpperCase()} ${cfg.baseURL || ""}${cfg.url || ""}`);
  }
  console.error("Migration failed:", err?.status ?? "", err?.message ?? err);
  if (err?.data) console.error("Server response:", JSON.stringify(err.data, null, 2));
  process.exit(1);
});
