import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import ts from "typescript";

async function helper(appId, mappedAppId, mapped = { hero: "managed-permalink" }) {
  let source = readFileSync("src/lib/images.ts", "utf8");
  source = source.replace(/import declaredAssets[^;]+;/, 'const declaredAssets = { hero: { file: "public/images/hero.webp" } };');
  source = source.replace(/import importedAssets[^;]+;/, `const importedAssets = ${JSON.stringify({ appId: mappedAppId, assets: mapped })};`);
  source = source.replace(/import \{ appId, asset, getClient \}[^;]+;/, `
    const appId = ${JSON.stringify(appId)};
    const asset = (path) => "/app/local/" + path;
    const getClient = () => ({assets: (permalink) => "https://api.invalid/apps/" + appId + "/assets/" + permalink});
  `);
  const js = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.ESNext } }).outputText;
  return import(`data:text/javascript;base64,${Buffer.from(js).toString("base64")}`);
}
test("local image resolution respects the preview base", async () => {
  const { image } = await helper("", null);
  assert.equal(image("hero"), "/app/local/images/hero.webp");
});
test("hosted resolution uses the destination app's managed image", async () => {
  const { image } = await helper("new-app", "new-app");
  assert.equal(image("hero"), "https://api.invalid/apps/new-app/assets/managed-permalink");
});
test("missing or foreign hosted mappings fail without a local fallback", async () => {
  for (const [app, map] of [["foreign-app", {hero: "old"}], ["new-app", {}]]) {
    const { image } = await helper("new-app", app, map);
    assert.throws(() => image("hero"), /has not been imported/);
  }
});
test("undeclared images fail in both modes", async () => {
  for (const app of ["", "new-app"]) {
    const { image } = await helper(app, app);
    assert.throws(() => image("missing"), /Unknown image/);
  }
});
