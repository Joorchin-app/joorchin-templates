import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createMockBackend, DEFAULT_MOCK_APP_ID, MOCK_OTP, MOCK_REFRESH_TOKEN, MOCK_TOKEN } from "./mock-backend.mjs";

const models = JSON.parse(readFileSync("examples/projects/models.json", "utf8"));
async function run(check) {
  const { server } = createMockBackend({ models, seed: { project: [{ slug: "a", title: "A", published: true, sortOrder: 2, secret: "x" }, { slug: "b", title: "B", published: false, sortOrder: 1 }] } });
  await new Promise((r) => server.listen(0, r));
  const origin = `http://localhost:${server.address().port}`;
  const base = `${origin}/api/v1/apps/${DEFAULT_MOCK_APP_ID}`;
  try { await check(base, origin); } finally { server.close(); }
}
test("public reads obey publicRead fields and where; writes need a session and required fields", () => run(async (base) => {
  const list = await (await fetch(`${base}/entities/project?sort=sortOrder`)).json();
  assert.equal(list.items.length, 1);
  assert.equal(list.items[0].secret, undefined);
  assert.equal((await fetch(`${base}/entities/project`, { method: "POST", body: "{}" })).status, 401);
  const invalid = await fetch(`${base}/entities/project`, { method: "POST", headers: { Authorization: `Bearer ${MOCK_TOKEN}` }, body: JSON.stringify({ slug: "only-slug" }) });
  assert.equal(invalid.status, 422);
  const made = await fetch(`${base}/entities/project`, { method: "POST", headers: { Authorization: `Bearer ${MOCK_TOKEN}` }, body: JSON.stringify({ slug: "c", title: "C" }) });
  assert.equal(made.status, 201);
  assert.equal((await fetch(`${base}/entities/nope`)).status, 404);
}));
test("mock token is a valid base64url JWT carrying appId; customer auth, contact-info and bookings respond", () => run(async (base, origin) => {
  const parts = MOCK_TOKEN.split(".");
  assert.equal(parts.length, 3);
  const payload = JSON.parse(Buffer.from(parts[1], "base64url").toString("utf8"));
  assert.equal(payload.appId, DEFAULT_MOCK_APP_ID);
  const login = await (await fetch(`${origin}/api/v1/auth/verify-otp`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-app-id": DEFAULT_MOCK_APP_ID },
    body: JSON.stringify({ phoneNumber: "+989121234567", otp: MOCK_OTP }),
  })).json();
  assert.ok(login.token.split(".").length === 3);
  assert.equal(login.refreshToken, MOCK_REFRESH_TOKEN);
  const refreshed = await fetch(`${origin}/api/v1/auth/refresh`, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-app-id": DEFAULT_MOCK_APP_ID },
    body: JSON.stringify({ refreshToken: MOCK_REFRESH_TOKEN }),
  });
  assert.equal(refreshed.status, 200);
  assert.equal((await fetch(`${base}/plugins/contact-info`)).status, 200);
  assert.equal((await fetch(`${base}/plugins/bookings/availability`)).status, 200);
  assert.equal((await fetch(`${base}/plugins/bookings/data/booking_service`)).status, 200);
}));
test("forms submissions are accepted and unknown routes say so", () => run(async (base) => {
  assert.equal((await fetch(`${base}/plugins/forms/messages`, { method: "POST", body: JSON.stringify({ name: "n", message: "m" }) })).status, 200);
  assert.equal((await fetch(`${base}/plugins/ecommerce/cart`)).status, 501);
}));
