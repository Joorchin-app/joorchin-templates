#!/usr/bin/env node
/**
 * Migrate mock data from src/data/artworks.js and ArtistStatement.jsx
 * into Joorchin Studio entity collections defined in joorchin/models.json.
 *
 * Usage:
 *   JOORCHIN_TOKEN="<owner-jwt>" node scripts/seed-studio.mjs
 *   node scripts/seed-studio.mjs --dry-run
 *   node scripts/seed-studio.mjs --only=artwork,print_edition
 *   node scripts/seed-studio.mjs --phone=09123456789
 */

import fs from "node:fs";
import path from "node:path";
import readline from "node:readline/promises";
import { stdin as input, stdout as output } from "node:process";
import vm from "node:vm";

const ROOT = process.cwd();

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const lines = fs.readFileSync(filePath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) continue;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    if (!(key in process.env)) {
      process.env[key] = val;
    }
  }
}

loadEnvFile(path.join(ROOT, ".env.local"));
loadEnvFile(path.join(ROOT, ".env"));

const args = process.argv.slice(2);
const flags = new Set(args.filter((a) => a.startsWith("--") && !a.includes("=")));
const getArg = (name) => {
  const prefix = `--${name}=`;
  const match = args.find((a) => a.startsWith(prefix));
  return match ? match.slice(prefix.length) : null;
};

const DRY_RUN = flags.has("--dry-run");
const FORCE = flags.has("--force");
const ONLY = getArg("only")
  ? new Set(getArg("only").split(",").map((s) => s.trim()).filter(Boolean))
  : null;

const APP_ID = getArg("app-id") || process.env.VITE_APP_ID || "6b13b071bd228a81e55375cd";
// Origin only — `/api/v1` is appended by apiRequest(). A pasted origin that already
// ends in `/api/v1` is normalized instead of producing `/api/v1/api/v1/...` 404s.
const DEFAULT_SERVER_URL = "https://api.joorchin.ai";
const SERVER_URL = (
  getArg("server") ||
  process.env.JOORCHIN_LOCAL_API_URL ||
  process.env.VITE_JOORCHIN_SERVER_URL ||
  process.env.JOORCHIN_SERVER_URL ||
  DEFAULT_SERVER_URL
)
  .trim()
  .replace(/\/+$/, "")
  .replace(/\/api\/v1$/i, "");
const APP_ID_PATTERN = /^[a-f0-9]{24}$/i;

/** Load exported constants from src/data/artworks.js without Vite path aliases. */
async function loadArtworksData() {
  const filePath = path.join(ROOT, "src", "data", "artworks.js");
  const source = fs
    .readFileSync(filePath, "utf8")
    .replace(/^\s*import\s+\{\s*image\s*\}\s+from\s+["']@\/lib\/images["'];?\s*$/m, "const image = () => '';");
  const encoded = Buffer.from(source, "utf8").toString("base64");
  return import(`data:text/javascript;base64,${encoded}`);
}

/** Load EXHIBITIONS and COLLABORATIONS from ArtistStatement.jsx. */
function loadArtistStatementData() {
  const filePath = path.join(ROOT, "src", "components", "atelier", "ArtistStatement.jsx");
  const source = fs.readFileSync(filePath, "utf8");
  const endMarker = source.indexOf("export default function ArtistStatement");
  if (endMarker === -1) {
    throw new Error("Could not locate ArtistStatement component boundary.");
  }
  const preamble = source
    .slice(0, endMarker)
    .replace(/^\s*import\s+.*?;?\s*$/gm, "");
  const sandbox = {};
  vm.runInNewContext(`${preamble}\nthis.EXHIBITIONS = EXHIBITIONS; this.COLLABORATIONS = COLLABORATIONS;`, sandbox);
  return {
    EXHIBITIONS: sandbox.EXHIBITIONS || [],
    COLLABORATIONS: sandbox.COLLABORATIONS || [],
  };
}

function buildCollections(artworksMod, artistMod) {
  const featuredServiceIds = new Set((artworksMod.SERVICES || []).map((s) => s.id));

  return [
    {
      entity: "artwork",
      uniqueKey: (r) => r.frame,
      records: (artworksMod.ARTWORKS || []).map(({ id: _id, ...rest }) => rest),
    },
    {
      entity: "print_edition",
      uniqueKey: (r) => r.frame || r.title,
      records: (artworksMod.PRINTS || []).map(({ id: _id, ...rest }, idx) => ({
        ...rest,
        sortOrder: idx + 1,
      })),
    },
    {
      entity: "service",
      uniqueKey: (r) => `${r.num || ""}::${r.title}`,
      records: (artworksMod.ALL_SERVICES || []).map(({ id, ...rest }, idx) => ({
        ...rest,
        featured: featuredServiceIds.has(id),
        sortOrder: idx + 1,
      })),
    },
    {
      entity: "series",
      uniqueKey: (r) => `${r.num || ""}::${r.title}`,
      records: (artworksMod.SERIES || []).map(({ id: _id, ...rest }, idx) => ({
        ...rest,
        sortOrder: idx + 1,
      })),
    },
    {
      entity: "hero_frame",
      uniqueKey: (r) => r.code,
      records: (artworksMod.HERO_FRAMES || []).map((item, idx) => ({
        ...item,
        sortOrder: idx + 1,
      })),
    },
    {
      entity: "darkroom_plate",
      uniqueKey: (r) => r.slug,
      records: (artworksMod.DARKROOM_PLATES || []).map(({ id, ...rest }, idx) => ({
        slug: id,
        ...rest,
        sortOrder: idx + 1,
      })),
    },
    {
      entity: "exhibition",
      uniqueKey: (r) => `${r.year}::${r.title}`,
      records: (artistMod.EXHIBITIONS || []).map((item, idx) => ({
        ...item,
        sortOrder: idx + 1,
      })),
    },
    {
      entity: "collaboration",
      uniqueKey: (r) => r.name,
      records: (artistMod.COLLABORATIONS || []).map((name, idx) => ({
        name,
        sortOrder: idx + 1,
      })),
    },
  ];
}

async function apiRequest(urlPath, { method = "GET", token, cookie, body } = {}) {
  const url = `${SERVER_URL}${urlPath}`;
  const headers = {};
  if (token) headers.Authorization = `Bearer ${token}`;
  if (cookie) headers.Cookie = cookie;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const res = await fetch(url, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const text = await res.text();
  let json = null;
  try {
    json = text ? JSON.parse(text) : null;
  } catch {
    json = null;
  }
  return { ok: res.ok, status: res.status, json, text };
}

function normalizeToken(raw) {
  if (!raw) return null;
  return raw.trim().replace(/^["']|["']$/g, "").replace(/^Bearer\s+/i, "").trim() || null;
}

function describeJwt(token) {
  if (!token) return "no token";
  const parts = token.split(".");
  if (parts.length !== 3) return `not a JWT (${parts.length} parts)`;
  try {
    const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
    const exp = payload.exp ? new Date(payload.exp * 1000).toISOString() : "none";
    const expired = payload.exp ? Date.now() > payload.exp * 1000 : false;
    return `aud=${payload.aud ?? "?"}, role=${payload.role ?? "?"}, appId=${payload.appId ?? "?"}, exp=${exp}${expired ? " (EXPIRED)" : ""}`;
  } catch {
    return "unreadable JWT payload";
  }
}

async function obtainToken() {
  if (process.env.JOORCHIN_TOKEN) {
    return normalizeToken(process.env.JOORCHIN_TOKEN);
  }
  const phone = getArg("phone") || process.env.JOORCHIN_STAFF_PHONE;
  if (!phone) {
    return null;
  }

  const password = getArg("password") || process.env.JOORCHIN_STAFF_PASSWORD;
  if (password) {
    const { createClient } = await import("@joorchin/client-sdk");
    const sdk = createClient({ appId: APP_ID, serverUrl: SERVER_URL });
    try {
      const result = await sdk.auth.loginStaffWithPassword(phone, password);
      return result?.access_token || sdk.auth.getSession()?.accessToken || null;
    } catch (staffErr) {
      const msg = staffErr instanceof Error ? staffErr.message : String(staffErr);
      if (msg.includes("رمز عبور تنظیم نشده")) {
        const platformResult = await sdk.platform.auth.loginWithPassword(phone, password);
        return platformResult?.access_token || platformResult?.token || null;
      }
      throw staffErr;
    }
  }

  console.log(`Requesting admin OTP for ${phone}...`);
  const initRes = await apiRequest(`/api/v1/apps/${APP_ID}/auth/admin/initiate`, {
    method: "POST",
    body: { phone },
  });
  if (!initRes.ok) {
    throw new Error(`Admin OTP initiate failed (${initRes.status}): ${initRes.text}`);
  }

  const rl = readline.createInterface({ input, output });
  try {
    const otp = (await rl.question("Enter OTP code: ")).trim();
    const verifyRes = await apiRequest(`/api/v1/apps/${APP_ID}/auth/admin/verify-otp`, {
      method: "POST",
      body: { phone, otp },
    });
    if (!verifyRes.ok) {
      throw new Error(`Admin OTP verify failed (${verifyRes.status}): ${verifyRes.text}`);
    }
    return verifyRes.json?.token || verifyRes.json?.access_token || verifyRes.json?.data?.token || null;
  } finally {
    rl.close();
  }
}

function extractRows(json) {
  if (Array.isArray(json)) return json;
  if (json && typeof json === "object") {
    for (const key of ["items", "data", "results", "rows", "records", "list"]) {
      if (Array.isArray(json[key])) return json[key];
    }
  }
  return [];
}

async function seedCollection(collection, { token, cookie }) {
  const { entity, uniqueKey, records } = collection;
  const basePath = `/api/v1/apps/${APP_ID}/entities/${encodeURIComponent(entity)}`;

  let existingKeys = new Set();
  if (!FORCE) {
    const existingRes = await apiRequest(`${basePath}?limit=500`, { token, cookie });
    if (existingRes.ok) {
      const existingRows = extractRows(existingRes.json);
      existingKeys = new Set(existingRows.map(uniqueKey));
    }
  }

  const toCreate = FORCE
    ? records
    : records.filter((rec) => !existingKeys.has(uniqueKey(rec)));

  if (toCreate.length === 0) {
    console.log(`[${entity}] 0 to insert (${records.length} already present).`);
    return { entity, created: 0, skipped: records.length };
  }

  // Try bulk endpoint first, fall back to individual POSTs if bulk is unavailable.
  const bulkRes = await apiRequest(`${basePath}/bulk`, {
    method: "POST",
    token,
    cookie,
    body: toCreate,
  });

  if (bulkRes.ok) {
    console.log(`[${entity}] bulk-inserted ${toCreate.length} record(s) (skipped ${records.length - toCreate.length}).`);
    return { entity, created: toCreate.length, skipped: records.length - toCreate.length };
  }

  if (bulkRes.status === 401 || bulkRes.status === 403) {
    throw new Error(
      `[${entity}] Authorization failed (${bulkRes.status}). Token info: ${describeJwt(token)}.\n` +
        `Make sure JOORCHIN_TOKEN is an active owner/admin JWT for app ${APP_ID} (or use --phone=<number>).\n` +
        `Response: ${bulkRes.text}`,
    );
  }

  let created = 0;
  for (const record of toCreate) {
    const res = await apiRequest(basePath, {
      method: "POST",
      token,
      cookie,
      body: record,
    });
    if (!res.ok) {
      throw new Error(`[${entity}] Failed creating "${uniqueKey(record)}" (${res.status}): ${res.text}`);
    }
    created += 1;
  }
  console.log(`[${entity}] inserted ${created} record(s) (skipped ${records.length - toCreate.length}).`);
  return { entity, created, skipped: records.length - toCreate.length };
}

async function main() {
  const artworksMod = await loadArtworksData();
  const artistMod = loadArtistStatementData();
  const collections = buildCollections(artworksMod, artistMod).filter(
    (c) => !ONLY || ONLY.has(c.entity),
  );

  console.log(`Target App: ${APP_ID}`);
  console.log(`Server URL: ${SERVER_URL}`);
  console.log(`Collections: ${collections.map((c) => `${c.entity}(${c.records.length})`).join(", ")}`);

  if (DRY_RUN) {
    for (const col of collections) {
      console.log(`\n--- ${col.entity} (${col.records.length} records) ---`);
      console.log(JSON.stringify(col.records[0], null, 2));
    }
    console.log("\nDry run complete. No requests were sent.");
    return;
  }

  if (!APP_ID_PATTERN.test(APP_ID)) {
    throw new Error(
      `App ID "${APP_ID}" is not a 24-character hex Joorchin app ID. ` +
        "Pass --app-id=<id> or set VITE_APP_ID to the Studio app (6b13b071bd228a81e55375cd).",
    );
  }

  // Reachability is checked first so a blocked origin (DNS, TLS, protected host)
  // is reported as such instead of surfacing later as an opaque entity error.
  try {
    const probe = await fetch(`${SERVER_URL}/api/v1/health`, { method: "GET" });
    if (probe.status >= 500) throw new Error(`health endpoint returned ${probe.status}`);
  } catch (error) {
    throw new Error(
      `Cannot reach ${SERVER_URL}/api/v1/health: ${error instanceof Error ? error.message : error}. ` +
        "Check the network, then pass --server=https://api.joorchin.ai.",
    );
  }

  const cookie = process.env.JOORCHIN_COOKIE?.trim() || null;
  const token = await obtainToken();
  if (!token && !cookie) {
    console.error(
      "\nMissing authentication token.\n" +
        "Set JOORCHIN_TOKEN to an owner/admin JWT for this app, or pass --phone=<number> to sign in via admin OTP:\n" +
        "  $env:JOORCHIN_TOKEN=\"<your-jwt>\"; node scripts/seed-studio.mjs\n" +
        "  node scripts/seed-studio.mjs --phone=09123456789\n",
    );
    process.exit(1);
  }

  let totalCreated = 0;
  let totalSkipped = 0;
  for (const col of collections) {
    const result = await seedCollection(col, { token, cookie });
    totalCreated += result.created;
    totalSkipped += result.skipped;
  }

  console.log(`\nDone! Created: ${totalCreated}, Skipped: ${totalSkipped}.`);
}

main().catch((err) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
