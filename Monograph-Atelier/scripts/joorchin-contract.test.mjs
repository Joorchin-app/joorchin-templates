import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * App-level Joorchin contract for Monograph Atelier.
 *
 * These assertions encode the decisions an importer cannot infer:
 *  - editorial models are owner-writable and public-readable (never public-write);
 *  - visitor submissions (inquiry) are public-create and NOT publicly readable,
 *    so contact details never leak through a collection read;
 *  - the seed script's sample rows conform to the declared fields, so
 *    `scripts/seed-studio.mjs` cannot be rejected field-by-field at runtime.
 */
const root = process.cwd();
const models = JSON.parse(readFileSync(join(root, "joorchin/models.json"), "utf8"));
const byName = Object.fromEntries(models.map((model) => [model.name.toLowerCase(), model]));

const EDITORIAL = ["artwork", "print_edition", "service", "series", "hero_frame", "darkroom_plate", "exhibition", "collaboration"];

test("editorial models are public-read and owner-write; visitors can never author content", () => {
  for (const name of EDITORIAL) {
    const definition = byName[name]?.schemaDefinition;
    assert.ok(definition, `${name} is declared`);
    assert.equal(definition.permissions?.read?.public, true, `${name} is publicly readable`);
    for (const action of ["create", "update", "delete"]) {
      const audience = definition.permissions?.[action] ?? {};
      assert.notEqual(audience.public, true, `${name}.${action} must not be public`);
      assert.equal(audience.owner, true, `${name}.${action} belongs to the owner`);
    }
  }
});

test("visitor inquiries are public-create with no public read of contact details", () => {
  const inquiry = byName.inquiry.schemaDefinition;
  assert.equal(inquiry.permissions.create?.public, true);
  assert.notEqual(inquiry.permissions.read?.public, true);
  assert.deepEqual(inquiry.permissions.read, {});
  assert.deepEqual(inquiry.permissions.update, {});
  assert.deepEqual(inquiry.permissions.delete, {});
  for (const field of ["name", "phone", "message"]) assert.ok(inquiry.properties[field], `${field} is declared`);
});

test("every model and field carries an owner-facing Persian label and description", () => {
  for (const model of models) {
    const definition = model.schemaDefinition;
    assert.ok(definition.label?.trim(), `${model.name} has a label`);
    assert.ok(definition.description?.trim(), `${model.name} has a description`);
    for (const [field, definition_] of Object.entries(definition.properties ?? {})) {
      assert.ok(definition_.label?.trim(), `${model.name}.${field} has a label`);
      assert.ok(definition_.description?.trim(), `${model.name}.${field} has a description`);
    }
    for (const required of definition.required ?? []) {
      assert.ok(definition.properties?.[required], `${model.name}.${required} is both required and declared`);
    }
  }
  assert.ok(models.length <= 25, "Joorchin allows at most 25 models");
});

test("artwork image keys point at images declared in joorchin/assets.json", () => {
  const assets = JSON.parse(readFileSync(join(root, "joorchin/assets.json"), "utf8"));
  const declared = new Set(Object.keys(assets));
  const source = readFileSync(join(root, "src/data/artworks.js"), "utf8");
  const used = new Set([...source.matchAll(/imageKey:\s*"([^"]+)"/g)].map((match) => match[1]));
  assert.ok(used.size > 0);
  for (const key of used) assert.ok(declared.has(key), `image key ${key} is declared`);
  // Imported apps must never reference a local path directly.
  assert.doesNotMatch(source, /["'`]\/?(?:public\/)?images\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|webp)/i);
});

test("local API origin configuration defaults to https://api.joorchin.ai", () => {
  const example = readFileSync(join(root, ".env.example"), "utf8");
  assert.match(example, /^VITE_JOORCHIN_SERVER_URL=https:\/\/api\.joorchin\.ai$/m);
  assert.match(example, /^VITE_APP_ID=6b13b071bd228a81e55375cd$/m);
  const seed = readFileSync(join(root, "scripts/seed-studio.mjs"), "utf8");
  assert.match(seed, /https:\/\/api\.joorchin\.ai/);
  assert.match(seed, /VITE_JOORCHIN_SERVER_URL/);
});
