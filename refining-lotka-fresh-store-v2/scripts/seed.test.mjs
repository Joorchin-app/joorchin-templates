import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";
import { readProject } from "./project-contract.mjs";

const seed = JSON.parse(readFileSync("joorchin/seed.json", "utf8"));
const { models, assets } = readProject();

test("seed fields match the declared models and have unique identities", () => {
  for (const [model, rows] of Object.entries(seed)) {
    const { properties, required, publicRead, permissions } = models.find(m => m.name === model).schemaDefinition;
    assert.equal(permissions.read.public, true);
    for (const action of ["create", "update", "delete"]) {
      assert.deepEqual(Object.keys(permissions[action]), ["roles"]);
      assert.ok(permissions[action].roles.includes("preset:site_admin"));
    }
    const seen = new Set();
    for (const row of rows) {
      const field = "slug" in row ? "slug" : "key";
      assert.equal(properties[field].unique, true);
      assert.ok(row[field] && !seen.has(row[field]));
      seen.add(row[field]);
      for (const name of required) assert.ok(row[name] != null);
      for (const [name, value] of Object.entries(row)) {
        const spec = properties[name];
        assert.ok(spec, model + "." + name);
        assert.equal(spec.type, Array.isArray(value) ? "array" : typeof value);
        if (spec.maxLength) assert.ok(value.length <= spec.maxLength);
        assert.ok(publicRead.fields.includes(name));
      }
      if (field === "slug") {
        assert.equal(row.published, true);
        assert.deepEqual(publicRead.where, { published: true });
      }
    }
  }
});

test("products and portable image keys resolve", () => {
  const categories = new Set(seed.category.map(c => c.slug));
  assert.equal(categories.size, 5);
  for (const p of seed.product) {
    assert.ok(categories.has(p.categorySlug || p.categoryId));
    assert.ok((p.priceToman ?? p.price) > 0);
  }
  for (const [, key] of JSON.stringify(seed).matchAll(/lotka:([a-z-]+)/g)) assert.ok(assets[key], key);
});

test("retry after a partial import skips edited products and does not duplicate rows", async () => {
  const code = readFileSync("src/lib/seed.ts", "utf8").replace(/^import .*$/gm, "");
  const js = ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const { missingRecords } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
  for (const rows of Object.values(seed)) {
    const edited = { ...rows[0], name: "ویرایش مدیر" };
    const missing = missingRecords(rows, [edited]);
    assert.deepEqual(missing, rows.slice(1));
    assert.deepEqual(missingRecords(rows, [edited, ...missing]), []);
  }
});


test("automatic setup runs only on a completely empty store and never after a failed read", async () => {
  const code = readFileSync("src/lib/seed.ts", "utf8").replace(/^import .*$/gm, "");
  const js = ts.transpileModule(code, { compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 } }).outputText;
  const { populate } = await import("data:text/javascript;base64," + Buffer.from(js).toString("base64"));
  const writes = [];
  const save = async (name, rows) => writes.push([name, rows.length]);
  await populate(seed, async name => name === "product" ? [{ slug: "custom" }] : [], save, true);
  await assert.rejects(populate(seed, async () => { throw new Error("offline"); }, save, true));
  assert.deepEqual(writes, []);
  await populate(seed, async () => [], save, true);
  assert.deepEqual(writes, Object.entries(seed).map(([name, rows]) => [name, rows.length]));
});
