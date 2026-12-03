import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdirSync, mkdtempSync, readFileSync, writeFileSync, rmSync, symlinkSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { readProject } from "./project-contract.mjs";

function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), "j-t-contract-"));
  try {
    cpSync("joorchin", join(root, "joorchin"), { recursive: true });
    cpSync("public", join(root, "public"), { recursive: true });
    // App templates ship no images, and Git does not keep an empty public/images directory.
    mkdirSync(join(root, "public/images"), { recursive: true });
    // Deliberate contract fixtures, independent of this template's business models/assets.
    writeFileSync(join(root, "joorchin/models.json"), JSON.stringify([{name:"inquiry",schemaDefinition:{label:"Inquiry / درخواست",description:"Test / آزمون",permissions:{create:{public:true},read:{},update:{},delete:{}},properties:{name:{type:"string",label:"Name / نام",description:"Name / نام"}},required:["name"]}}]));
    writeFileSync(join(root, "joorchin/assets.json"), JSON.stringify({sample:{file:"public/images/sample.png"}}));
    writeFileSync(join(root, "public/images/sample.png"), Buffer.from("89504e470d0a1a0a0000000d49484452000000010000000108060000001f15c4890000000b49444154789c636000020000050001a5f645400000000049454e44ae426082", "hex"));
    run(root);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
test("template declarations satisfy the model and asset contracts", () => {
  const result = readProject();
  assert.ok(Array.isArray(result.models));
  assert.ok(result.assets && typeof result.assets === "object");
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
    writeFileSync(join(root, "joorchin/models.json"), JSON.stringify([...models, { ...models[0], name: "Inquiry" }]));
    assert.throws(() => readProject(root), /Duplicate model/);
    models[0].schemaDefinition.properties.name.relationTarget = "missing";
    writeFileSync(join(root, "joorchin/models.json"), JSON.stringify(models));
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
