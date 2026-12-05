import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, writeFileSync, rmSync, symlinkSync } from "node:fs";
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
test("template declares its storefront images and only its own models", () => {
  const result = readProject();
  assert.deepEqual(result.assets.sample, undefined);
  assert.equal(result.assets.hero.file, "public/images/hero.jpg");
  assert.ok(result.assets["product-long-coat"]);
  assert.deepEqual(result.models.map((model) => model.name), ["newsletter"]);
  assert.deepEqual(result.models[0].schemaDefinition.permissions, {
    create: { public: true },
    read: {},
    update: {},
    delete: {},
  });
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
    const project = {
      name: "project",
      schemaDefinition: {
        label: "Projects",
        description: "Published portfolio projects",
        properties: { title: { type: "string", label: "Title", description: "Public project title" } },
        required: ["title"],
        permissions: { read: { public: true }, create: {}, update: {}, delete: {} },
        publicRead: { fields: ["title"] },
      },
    };
    const modelsFile = join(root, "joorchin/models.json");
    writeFileSync(modelsFile, JSON.stringify([project]));
    assert.deepEqual(readProject(root).models, [project]);
    writeFileSync(modelsFile, JSON.stringify([project, { ...project, name: "Project" }]));
    assert.throws(() => readProject(root), /Duplicate model/);
    project.schemaDefinition.properties.title.relationTarget = "missing";
    writeFileSync(modelsFile, JSON.stringify([project]));
    assert.throws(() => readProject(root), /Unknown relation/);
  });
  fixture((root) => {
    rmSync(join(root, "public/images/hero.jpg"));
    assert.throws(() => readProject(root));
  });
});
test("rejects a symlinked image even when it points to a valid file", () => fixture((root) => {
  rmSync(join(root, "public/images/hero.jpg"));
  symlinkSync(join(process.cwd(), "public/images/hero.jpg"), join(root, "public/images/hero.jpg"));
  assert.throws(() => readProject(root), /Symlink/);
}));
