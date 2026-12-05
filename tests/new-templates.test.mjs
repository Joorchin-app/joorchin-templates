import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";
import { resolve } from "node:path";
import { templates, root } from "../scripts/check-templates.mjs";
import { pageRoutePath } from "../Boiler-plate/src/lib/page-routes.js";
export const addedTemplates = templates.filter((t) =>
  existsSync(resolve(root, t.path, "scripts/template-features.test.mjs")),
);
const read = (path) => readFileSync(resolve(root, path), "utf8");
for (const entry of addedTemplates) {
  test(`${entry.path}: bilingual category features and safe data audiences`, () => {
    const config = JSON.parse(read(`${entry.path}/src/site/config.json`));
    const models = JSON.parse(read(`${entry.path}/joorchin/models.json`));
    assert.equal(config.slug, entry.path);
    assert.equal(entry.joorchinAppId, null);
    if (config.type === "app") {
      assert.equal(models.length, config.models.length);
      for (const m of models) {
        for (const action of ["create", "read", "update", "delete"])
          assert.deepEqual(m.schemaDefinition.permissions[action], {
            owner: true,
          });
        assert.deepEqual(m.schemaDefinition.properties.language.enum, [
          "en",
          "fa",
        ]);
      }
      for (const m of config.models)
        for (const field of m.fields)
          if (field.type.startsWith("ref:"))
            assert.ok(
              config.models.some((other) => other.name === field.type.slice(4)),
            );
      assert.doesNotMatch(
        read(`${entry.path}/src/site/Workspace.jsx`),
        /localStorage|backoffice\//,
      );
    } else if (config.type === "site") {
      assert.equal(models[0].name, config.model);
      assert.deepEqual(models[0].schemaDefinition.permissions, {
        create: { public: true },
        read: {},
        update: {},
        delete: {},
      });
      for (const key of ["email", "language", "consent"])
        assert.ok(models[0].schemaDefinition.required.includes(key));
      const code = read(`${entry.path}/src/site/Inquiry.jsx`);
      assert.match(code, /savePublic/);
      assert.match(code, /language: lang|eventPayload\(values, lang\)/);
    } else {
      assert.deepEqual(models, [], "commerce models belong to the plugin");
      assert.match(
        read(`${entry.path}/src/site/Shop.jsx`),
        /@\/api\/plugins\/ecommerce/,
      );
      assert.equal(
        pageRoutePath("src/pages/Products/[slug].jsx"),
        "/products/:slug",
      );
      assert.ok(
        existsSync(resolve(root, entry.path, "src/pages/Products/[slug].jsx")),
      );
      for (const card of config.cards) assert.ok(Number.isFinite(card.price));
    }
    for (const key of ["brand", "title", "intro"])
      for (const lang of ["en", "fa"]) assert.ok(config[key][lang]);
    assert.match(
      read(`${entry.path}/src/site/Chrome.jsx`),
      /documentElement.dir/,
    );
  });
}
test("the remaining template backlog is registered exactly once", () => {
  // 24 backlog templates + 2 professional-services sites + 10 second-wave
  // ecommerce shops + 1 full-checkout ecommerce store.
  assert.equal(addedTemplates.length, 37);
  assert.equal(
    addedTemplates.filter(
      (t) => JSON.parse(read(`${t.path}/src/site/config.json`)).type === "site",
    ).length,
    15,
  );
  assert.equal(
    addedTemplates.filter(
      (t) => JSON.parse(read(`${t.path}/src/site/config.json`)).type === "shop",
    ).length,
    16,
  );
  assert.equal(
    addedTemplates.filter(
      (t) => JSON.parse(read(`${t.path}/src/site/config.json`)).type === "app",
    ).length,
    6,
  );
});
