import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createMockBackend, MOCK_TOKEN } from "./mock-backend.mjs";

const models = JSON.parse(readFileSync("examples/projects/models.json", "utf8"));
async function run(check) {
  const { server } = createMockBackend({ models, seed: { project: [{ slug: "a", title: "A", published: true, sortOrder: 2, secret: "x" }, { slug: "b", title: "B", published: false, sortOrder: 1 }] } });
  await new Promise((r) => server.listen(0, r));
  const base = `http://localhost:${server.address().port}/api/v1/apps/t`;
  try { await check(base); } finally { server.close(); }
}
test("public reads obey publicRead fields and where; writes need a session", () => run(async (base) => {
  const list = await (await fetch(`${base}/entities/project?sort=sortOrder`)).json();
  assert.equal(list.items.length, 1);
  assert.equal(list.items[0].secret, undefined);
  assert.equal((await fetch(`${base}/entities/project`, { method: "POST", body: "{}" })).status, 401);
  const made = await fetch(`${base}/entities/project`, { method: "POST", headers: { Authorization: `Bearer ${MOCK_TOKEN}` }, body: JSON.stringify({ slug: "c", title: "C" }) });
  assert.equal(made.status, 201);
  assert.equal((await fetch(`${base}/entities/nope`)).status, 404);
}));
test("forms submissions are accepted and unknown routes say so", () => run(async (base) => {
  assert.equal((await fetch(`${base}/plugins/forms/messages`, { method: "POST", body: JSON.stringify({ name: "n", message: "m" }) })).status, 200);
  assert.equal((await fetch(`${base}/plugins/ecommerce/cart`)).status, 501);
}));
