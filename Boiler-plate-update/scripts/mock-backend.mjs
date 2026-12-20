// Local stand-in for the parts of the Joorchin API a site uses, driven by joorchin/models.json.
// It enforces the same visible rules (public read allowlist and `where`, writes need a session,
// required fields) so pages show real loading/data/error states during `node scripts/dev-mock.mjs`.
// It is a development aid only: data lives in memory and is never exported. Joorchin is authoritative.
import { createServer } from "node:http";
import { existsSync, readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

export const DEFAULT_MOCK_APP_ID = "000000000000000000000001";
export const MOCK_OTP = "123456";
export const MOCK_REFRESH_TOKEN = "mock-refresh-token";

const toBase64Url = (value) =>
  Buffer.from(JSON.stringify(value), "utf8").toString("base64url");

/** Mint a realistic unsigned base64url JWT so `src/api/auth.js` accepts it via `tokenMatchesApp()`. */
export function createMockJwt({ appId = DEFAULT_MOCK_APP_ID, role = "site_admin", sub = "mock-user-1", tokenKind = "site" } = {}) {
  const now = Math.floor(Date.now() / 1000);
  const header = toBase64Url({ alg: "none", typ: "JWT" });
  const payload = toBase64Url({
    sub,
    appId,
    role,
    tokenKind,
    iat: now,
    exp: now + 24 * 60 * 60,
  });
  return `${header}.${payload}.mock-sig`;
}

export const MOCK_TOKEN = createMockJwt({ appId: DEFAULT_MOCK_APP_ID, role: "site_admin" });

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

export function createMockBackend({ models = [], seed = {}, appId = DEFAULT_MOCK_APP_ID } = {}) {
  for (const model of models) {
    if (model?.schemaDefinition?.permissions?.create?.public === true) {
      console.warn(
        `[mock-backend] WARNING: model "${model.name}" declares permissions.create.public: true, ` +
        "but generic model writes require a signed-in session on Joorchin. Use the forms or bookings plugin instead."
      );
    }
  }

  const defs = new Map(models.map((m) => [m.name.toLowerCase(), m.schemaDefinition]));
  const tables = new Map([...defs.keys()].map((name) => [name, (seed[name] ?? []).map((row) => ({ _id: randomBytes(6).toString("hex"), created_at: new Date().toISOString(), updated_at: new Date().toISOString(), ...row }))]));
  const issuedTokens = new Set([MOCK_TOKEN]);
  const messages = [];
  const send = (res, status, body) => { res.writeHead(status, { "Content-Type": "application/json" }); res.end(JSON.stringify(body)); };
  const body = (req) => new Promise((resolveBody) => { let t = ""; req.on("data", (c) => (t += c)); req.on("end", () => { try { resolveBody(t ? JSON.parse(t) : {}); } catch { resolveBody({}); } }); });
  const authed = (req) => {
    const raw = req.headers.authorization || "";
    if (!raw.startsWith("Bearer ")) return false;
    return issuedTokens.has(raw.slice("Bearer ".length));
  };
  const issueSession = (role = "site_user", targetAppId = appId) => {
    const token = createMockJwt({ appId: targetAppId, role });
    issuedTokens.add(token);
    return { token, refreshToken: MOCK_REFRESH_TOKEN, user: { _id: "mock-user-1", role } };
  };

  const server = createServer(async (req, res) => {
    const url = new URL(req.url, "http://mock");
    if (url.pathname.startsWith("/api/v1/auth/")) {
      const action = url.pathname.slice("/api/v1/auth/".length);
      const headerAppId = String(req.headers["x-app-id"] || appId);
      if (action === "initiate" && req.method === "POST") return send(res, 200, { ok: true, message: `mock: use code ${MOCK_OTP}` });
      if (action === "verify-otp" && req.method === "POST") {
        const { otp } = await body(req);
        return otp === MOCK_OTP ? send(res, 200, issueSession("site_user", headerAppId)) : send(res, 401, { message: "کد نادرست است" });
      }
      if (action === "refresh" && req.method === "POST") {
        const { refreshToken } = await body(req);
        return refreshToken === MOCK_REFRESH_TOKEN ? send(res, 200, issueSession("site_user", headerAppId)) : send(res, 401, { message: "نشست منقضی شده است" });
      }
      if (action === "logout" && req.method === "POST") return send(res, 200, { ok: true });
    }

    const appMatch = url.pathname.match(/^\/api\/v1\/apps\/([^/]+)\/(.*)$/);
    if (!appMatch) return send(res, 404, { message: "mock backend: only /api/v1/apps/:id/* and /api/v1/auth/* are served" });
    const [, routeAppId, path] = appMatch;
    const [area, name, id] = path.split("/");

    if (area === "site-settings" && name === "public" && req.method === "GET") return send(res, 200, {});
    if (area === "users" && name === "me" && req.method === "GET") {
      return authed(req) ? send(res, 200, { _id: "mock-user-1", role: "site_user" }) : send(res, 401, { message: "برای ادامه وارد شوید" });
    }
    if (area === "auth" && name === "admin") {
      const step = path.split("/")[2];
      if (step === "initiate") return send(res, 200, { ok: true, message: `mock: use code ${MOCK_OTP}` });
      if (step === "verify-otp") {
        const { otp } = await body(req);
        return otp === MOCK_OTP ? send(res, 200, issueSession("site_admin", routeAppId)) : send(res, 401, { message: "کد نادرست است" });
      }
    }
    if (area === "plugins" && name === "contact-info" && req.method === "GET") {
      return send(res, 200, {
        version: "mock",
        updatedAt: new Date(0).toISOString(),
        channels: [],
        byPlacement: { header: [], footer: [], contact: [], about: [], floating: [] },
        byKind: {},
      });
    }
    if (area === "plugins" && name === "bookings" && req.method === "GET") {
      if (id === "availability") return send(res, 200, { slots: [] });
      if (id === "data") return send(res, 200, []);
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
      if (req.method === "POST") {
        const missing = (def.required ?? []).filter((field) => data[field] === undefined || data[field] === null || data[field] === "");
        if (missing.length) return send(res, 422, { error: { code: "VALIDATION_ERROR", message: `Missing required fields: ${missing.join(", ")}` } });
        const row = { _id: randomBytes(6).toString("hex"), created_at: now, updated_at: now, ...data };
        rows.push(row);
        return send(res, 201, row);
      }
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

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  const models = JSON.parse(readFileSync("joorchin/models.json", "utf8"));
  const seed = existsSync("joorchin/seed.mock.json") ? JSON.parse(readFileSync("joorchin/seed.mock.json", "utf8")) : {};
  const port = Number(process.env.MOCK_PORT || 4010);
  const appId = process.env.VITE_APP_ID || DEFAULT_MOCK_APP_ID;
  createMockBackend({ models, seed, appId }).server.listen(port, () => console.log(`mock backend on http://localhost:${port} for app ${appId} (OTP ${MOCK_OTP})`));
}
