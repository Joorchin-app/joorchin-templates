import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, readFileSync, writeFileSync, rmSync, symlinkSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { readProject } from "./project-contract.mjs";

function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), "j-t-contract-"));
  try {
    cpSync("joorchin", join(root, "joorchin"), { recursive: true });
    cpSync("public", join(root, "public"), { recursive: true });
    run(root);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
test("starter declarations include a real model and local image", () => {
  const result = readProject();
  assert.equal(result.models[0].name, "servicerequest");
  assert.equal(result.assets.workshop.file, "public/images/workshop.webp");
});
test("rejects incompatible contract versions, unknown model fields and unsafe image paths", () => {
  for (const [name, value] of [
    ["project", { contractVersion: 2 }],
    ["models", [{ name: "x", schemaDefinition: { properties: {}, injected: true } }]],
    ["assets", { hero: { file: "../../secret.png" } }],
  ]) fixture((root) => {
    writeFileSync(join(root, "joorchin", `${name}.json`), JSON.stringify(value));
    assert.throws(() => readProject(root));
  });
});
test("rejects duplicate models, unknown relations and missing image files", () => {
  fixture((root) => {
    const models = JSON.parse(readFileSync(join(root, "joorchin/models.json")));
    writeFileSync(join(root, "joorchin/models.json"), JSON.stringify([...models, { ...models[0], name: models[0].name.toUpperCase() }]));
    assert.throws(() => readProject(root), /Duplicate model/);
    models[0].schemaDefinition.properties.name.relationTarget = "missing";
    writeFileSync(join(root, "joorchin/models.json"), JSON.stringify(models));
    assert.throws(() => readProject(root), /Unknown relation/);
  });
  fixture((root) => {
    rmSync(join(root, "public/images/workshop.webp"));
    assert.throws(() => readProject(root));
  });
});
test("rejects a symlinked image even when it points to a valid file", () => fixture((root) => {
  rmSync(join(root, "public/images/workshop.webp"));
  symlinkSync(join(process.cwd(), "public/images/workshop.webp"), join(root, "public/images/workshop.webp"));
  assert.throws(() => readProject(root), /Symlink/);
}));
