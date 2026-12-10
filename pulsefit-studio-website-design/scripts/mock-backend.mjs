// Local stand-in for the parts of the Joorchin API a site uses, driven by joorchin/models.json.
// It enforces the same visible rules (public read allowlist and `where`, writes need a session)
// so pages show real loading/data/error states during `node scripts/dev-mock.mjs`.
// It is a development aid only: data lives in memory and is never exported. Joorchin is authoritative.
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";

export const MOCK_TOKEN = "mock-staff-token";
export const MOCK_OTP = "123456";

const matches = (row, filter) => Object.entries(filter ?? {}).every(([key, want]) => {
  if (want && typeof want === "object" && Array.isArray(want.$in)) return want.$in.includes(row[key]);
  return row[key] === want;
});
const sorted = (rows, sort) => {
  const keys = String(sort || "").split(",").filter(Boolean);
  return keys.length ? [...rows].sort((a, b) => {
    for (const k of keys) {
      const [field, dir] = k.startsWith("-") ? [k.slice(1), -1] : [k, 1];
      if (a[field] !== b[field]) return (a[field] > b[field] ? 1 : -1) * dir;
    }
    return 0;
  }) : rows;
};

export function createMockBackend({ models = [], seed = {} } = {}) {
  const defs = new Map(models.map((m) => [m.name.toLowerCase(), m.schemaDefinition]));
  const tables = new Map([...defs.keys()].map((name) => [name, (seed[name] ?? []).map((row) => ({ _id: randomBytes(6).toString("hex"), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...row }))]));
  const messages = [];
  const send = (res, status, body) => { res.writeHead(status, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
  const body = (req) => new Promise((resolve) => { let t = ""; req.on("data", (c) => (t += c)); req.on("end", () => { try { resolve(t ? JSON.parse(t) : {}); } catch { resolve({}); } }); });
  const authed = (req) => req.headers.authorization === `Bearer ${MOCK_TOKEN}`;

  const server = createServer(async (req, res) => {
    const url = new URL(req.url, "http://mock");
    const path = url.pathname.replace(/^\/api\/v1\/apps\/[^/]+\//, "");
    if (path === url.pathname) return send(res, 404, { message: "mock backend: only /api/v1/apps/:id/* is served" });
    const [area, name, id] = path.split("/");
    if (area === "auth" && name === "admin") {
      const step = path.split("/")[2];
      if (step === "initiate") return send(res, 200, { ok: true, message: `mock: use code ${MOCK_OTP}` });
      if (step === "verify-otp") {
        const { otp } = await body(req);
        return otp === MOCK_OTP ? send(res, 200, { token: MOCK_TOKEN, user: { role: "site_admin" } }) : send(res, 401, { message: "کد نادرست است" });
      }
    }
    if (area === "plugins" && name === "contact-info" && req.method === "GET") {
      const bundle = seed["contact-info"] ?? {
        version: "mock",
        updatedAt: new Date().toISOString(),
        channels: [],
        byPlacement: { header: [], footer: [], contact: [], about: [], floating: [] },
        byKind: {},
      };
      return send(res, 200, bundle);
    }
    if (area === "plugins" && name === "forms" && req.method === "POST") {
      const data = await body(req);
      if (!Object.keys(data).length) return send(res, 400, { message: "فرم خالی است" });
      messages.push({ ...data, at: new Date().toISOString() });
      return send(res, 200, { ok: true });
    }
    if (area === "entities") {
      const def = defs.get(String(name).toLowerCase());
      if (!def) return send(res, 404, { message: `Unknown model "${name}". Declare it in joorchin/models.json.` });
      const rows = tables.get(String(name).toLowerCase());
      const staff = authed(req);
      if (req.method === "GET") {
        const publicRead = def.permissions?.read?.public === true;
        if (!publicRead && !staff) return send(res, 401, { message: "Sign in required" });
        let list = rows;
        if (!staff && publicRead) {
          const where = def.publicRead?.where ?? {};
          const fields = def.publicRead?.fields;
          list = rows.filter((r) => matches(r, where)).map((r) => (fields ? Object.fromEntries(["_id", "created_at", "updated_at", ...fields].filter((f) => f in r).map((f) => [f, r[f]])) : r));
        }
        if (id) { const one = list.find((r) => r._id === id); return one ? send(res, 200, one) : send(res, 404, { message: "Not found" }); }
        const filter = url.searchParams.get("filter");
        const found = sorted(list.filter((r) => matches(r, filter ? JSON.parse(filter) : {})), url.searchParams.get("sort"));
        const skip = Number(url.searchParams.get("skip") ?? 0);
        const limit = Number(url.searchParams.get("limit") ?? 50);
        return send(res, 200, { items: found.slice(skip, skip + limit), total: found.length });
      }
      if (!staff) return send(res, 401, { message: "Sign in required for writes" });
      const data = await body(req);
      const now = new Date().toISOString();
      if (req.method === "POST") { const row = { _id: randomBytes(6).toString("hex"), created_at: now, updated_at: now, ...data }; rows.push(row); return send(res, 201, row); }
      const row = rows.find((r) => r._id === id);
      if (!row) return send(res, 404, { message: "Not found" });
      if (req.method === "DELETE") { rows.splice(rows.indexOf(row), 1); return send(res, 200, { ok: true }); }
      Object.assign(row, data, { updated_at: now });
      return send(res, 200, row);
    }
    send(res, 501, { message: `mock backend: "${path}" is not implemented; verify this call on a real Joorchin preview.` });
  });
  return { server, tables, messages };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const models = JSON.parse(readFileSync("joorchin/models.json", "utf8"));
  const seed = existsSync("joorchin/seed.mock.json") ? JSON.parse(readFileSync("joorchin/seed.mock.json", "utf8")) : {};
  const port = Number(process.env.MOCK_PORT || 4010);
  createMockBackend({ models, seed }).server.listen(port, () => console.log(`mock backend on http://localhost:${port} (staff OTP ${MOCK_OTP})`));
}
