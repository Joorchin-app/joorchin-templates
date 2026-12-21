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
test("the declared project files satisfy the contract", () => {
  const result = readProject();
  assert.ok(Array.isArray(result.models));
  for (const { file } of Object.values(result.assets)) assert.match(file, /^public\/images\//);
});
test("rejects malformed, unknown, duplicate and unsupported plugin declarations", () => {
  fixture((root) => {
    const file = join(root, "joorchin/plugins.json");
    for (const [value, error] of [
      [{ plugins: ["Bad ID"] }, /plugins.json/],
      [{ plugins: ["not-in-this-catalog"] }, /Unknown plugin id/],
      [{ plugins: ["forms", "forms"] }, /Duplicate plugin id/],
      [{ plugins: ["forms"], config: {} }, /additional properties/],
      [{ plugins: Array(31).fill("forms") }, /30/],
    ]) {
      writeFileSync(file, JSON.stringify(value));
      assert.throws(() => readProject(root), error);
    }
    writeFileSync(file, JSON.stringify({ plugins: ["ecommerce"] }));
    assert.deepEqual(readProject(root).plugins.plugins, ["ecommerce"]);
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
    rmSync(join(root, "public/images/sample.png"));
    assert.throws(() => readProject(root));
  });
});
test("rejects a symlinked image even when it points to a valid file", () => fixture((root) => {
  rmSync(join(root, "public/images/sample.png"));
  symlinkSync(join(process.cwd(), "public/images/sample.png"), join(root, "public/images/sample.png"));
  assert.throws(() => readProject(root), /Symlink/);
}));
