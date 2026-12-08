import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

async function helper(appId, mappedAppId, mapped = { hero: "managed-permalink" }) {
  let source = readFileSync("src/lib/images.js", "utf8");
  source = source.replace(/import declared[^;]+;/, 'const declared = { hero: { file: "public/images/hero.webp" } };');
  source = source.replace(/import imported[^;]+;/, `const imported = ${JSON.stringify({ appId: mappedAppId, assets: mapped })};`);
  source = source.replace(/import \{ buildAssetServePath \}[^;]+;/, `const {buildAssetServePath} = await import(${JSON.stringify(pathToFileURL(resolve("src/lib/asset-url.js")).href)});`);
  source = source.replaceAll("import.meta.env.VITE_APP_ID", JSON.stringify(appId)).replaceAll("import.meta.env.BASE_URL", JSON.stringify("/app/local/"));
  return import(`data:text/javascript;base64,${Buffer.from(source).toString("base64")}`);
}
test("local image resolution respects the preview base", async () => {
  assert.equal((await helper("", null)).image("hero"), "/app/local/images/hero.webp");
});
test("hosted resolution uses the destination app-scoped asset endpoint", async () => {
  assert.equal((await helper("new-app", "new-app")).image("hero",{width:600}), "/api/v1/apps/new-app/assets/managed-permalink?width=600");
});
test("missing or foreign hosted mappings fall back to bundled image in BYF mode", async () => {
  for (const [app, map] of [["foreign-app", {hero: "old"}], ["new-app", {}]])
    assert.equal((await helper("new-app", app, map)).image("hero"), "/app/local/images/hero.webp");
});
