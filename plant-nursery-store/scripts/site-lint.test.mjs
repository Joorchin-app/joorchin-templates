import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { execFileSync } from "node:child_process";
import { lintSite } from "./site-lint.mjs";

function lint(files, options) {
  const root = mkdtempSync(join(tmpdir(), "site-lint-"));
  try {
    for (const [path, text] of Object.entries(files)) { mkdirSync(dirname(join(root, path)), { recursive: true }); writeFileSync(join(root, path), text); }
    return lintSite(root, options).join("\n");
  } finally { rmSync(root, { recursive: true, force: true }); }
}
const model = (name, extra = {}) => JSON.stringify([{ name, schemaDefinition: { properties: { title: { type: "string" }, ...extra } } }]);
const base = { "joorchin/plugins.json": '{"plugins":[]}', "src/styles/t.css": ":root{--brand:red}" };

test("a wired site with a defined variable passes", () => {
  assert.equal(lint({ ...base, "joorchin/models.json": model("project"), "src/pages/Home.jsx": 'import { useEntityList } from "@/api/hooks";\nuseEntityList("project");\nconst s = "color: var(--brand)";' }), "");
});
test("hard-coded contact data is rejected", () => {
  const out = lint({ ...base, "joorchin/models.json": "[]", "src/pages/Home.jsx": 'export default () => <a href="tel:+98">09121234567 instagram.com/x</a>;' });
  assert.match(out, /hard-coded a phone number/);
  assert.match(out, /hard-coded a social link/);
});
test("undefined CSS variables, unknown models and unused models are reported", () => {
  const out = lint({ ...base, "joorchin/models.json": model("post"), "src/pages/Home.jsx": 'useEntityList("projects");\nconst c = "var(--color-bg)";' });
  assert.match(out, /--color-bg is not defined/);
  assert.match(out, /model "projects" is not declared/);
  assert.match(out, /model "post" is declared but no page/);
});
test("back-office imports are only allowed in the dashboard", () => {
  const imp = 'import { listMembers } from "@/api/backoffice/team";\n';
  assert.match(lint({ ...base, "joorchin/models.json": "[]", "src/pages/Home.jsx": imp }), /back-office SDK imported outside the dashboard/);
  assert.equal(lint({ ...base, "joorchin/models.json": "[]", "src/pages/Dashboard/index.jsx": imp }), "");
});
test("sortOrder must be indexed and the integration report must be filled in", () => {
  const files = { ...base, "joorchin/models.json": model("post", { sortOrder: { type: "number" } }), "src/pages/Home.jsx": 'useEntityList("post");', "JOORCHIN_INTEGRATION.md": "TODO(agent): fill" };
  const out = lint(files);
  assert.match(out, /sortOrder must set "index": true/);
  assert.match(out, /JOORCHIN_INTEGRATION.md still contains TODO\(agent\)/);
});
test("delivery checks also require documentation for a single static page", () => {
  const files = { ...base, "src/pages/Home.jsx": "export default () => null;" };
  const missing = lint(files, { delivery: true });
  assert.match(missing, /DESIGN.md is required/);
  assert.match(missing, /JOORCHIN_INTEGRATION.md is required/);
  const partial = lint({ ...files, "DESIGN.md": "Complete", "JOORCHIN_INTEGRATION.md": "## Plugins\nNone" }, { delivery: true });
  assert.match(partial, /Verification evidence/);
});
test("public writes on models, unused declared plugins, landlines and placement fallbacks are rejected", () => {
  const out = lint({
    "joorchin/plugins.json": '{"plugins":["contact-info","bookings","auth"]}',
    "joorchin/models.json": JSON.stringify([{
      name: "appointmentrequest",
      schemaDefinition: {
        permissions: { create: { public: true }, read: {}, update: {}, delete: {} },
        properties: { name: { type: "string" } },
      },
    }]),
    "src/pages/Home.jsx": [
      'import { createEntity } from "@/api/joorchin";',
      'import { useContactInfo } from "@/api/plugins/contact-info";',
      'export default () => { const { byPlacement, channels } = useContactInfo(); const rows = byPlacement?.footer?.length ? byPlacement.footer : channels; return <div>021-88001122 {rows.length}</div>; };',
      'async function send() { try { await createEntity("appointmentrequest", { name: "x" }); } catch { return false; } }',
    ].join("\n"),
  });
  assert.match(out, /permissions\.create\.public cannot be true/);
  assert.match(out, /plugin "bookings" is declared but no page/);
  assert.doesNotMatch(out, /plugin "auth" is declared/);
  assert.match(out, /landline phone number/);
  assert.match(out, /byPlacement\[placement\]/);
  assert.match(out, /catch block around a backend write/);
});
test("every authored page renders its first frame", () => {
  const out = execFileSync(process.execPath, ["scripts/check-routes.mjs"], { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
  assert.match(out, /pages rendered a first frame/);
});
