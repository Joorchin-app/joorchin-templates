// Local-only checks beyond Joorchin's trusted validator. They target mistakes seen in real
// external builds: hard-coded contact data, undefined theme variables, models that do not exist
// or are never used, back-office code outside the dashboard, and an unfilled integration report.
import { readdirSync, readFileSync, lstatSync, existsSync } from "node:fs";
import { join } from "node:path";

const skipDirs = new Set(["node_modules", "dist", ".git", "starters", ".cache"]);
const walk = (root, rel = "", out = []) => {
  for (const name of readdirSync(join(root, rel))) {
    if (skipDirs.has(name)) continue;
    const path = rel ? `${rel}/${name}` : name;
    const info = lstatSync(join(root, path));
    if (info.isDirectory()) walk(root, path, out); else if (info.isFile()) out.push(path);
  }
  return out;
};
const DASHBOARD = /^src\/(?:pages\/(?:Dashboard|Admin)|components\/dashboard|features\/dashboard)(?:\/|\.jsx$)/;
const CONTACT = [
  [/\b09\d{9}\b|\+98\s?9\d/, "a phone number"],
  [/\b0(?:21|26|31|41|51|61|71|81|86)-?\d{7,8}\b/, "a landline phone number"],
  [/instagram\.com\/|wa\.me\/|t\.me\/|api\.whatsapp\.com\//, "a social link"],
  [/mailto:[^\s"'`<>]+@/, "an email address"],
];
const ENTITY_CALL = /\b(?:useEntityList|useEntity|useEntityMutation|listEntities|getEntity|createEntity|updateEntity|deleteEntity|bulkCreateEntities)\s*(?:<[^>(]*>)?\(\s*["'`]([A-Za-z][A-Za-z0-9_]*)["'`]/g;
const PLUGIN_IMPORT = /(?:from\s*|import\s*(?:\(\s*)?)["'](?:@\/|(?:\.\.\/|\.\/)+)api\/plugins\/([a-z0-9-]+)(?:\.js)?["']/g;
const PLUGIN_CALL = /\b(?:usePluginList|usePluginRecord|usePluginMutation)\s*\(\s*["']([a-z0-9:_-]+)["']/g;
const IMPLICIT_PLUGINS = new Set(["auth", "seo", "i18n", "trust-seals"]);
const SILENT_WRITE_CATCH = /(?:createEntity|updateEntity|deleteEntity|bookSlot|submitContactMessage|submitForm)\s*\([^)]*\)[\s\S]{0,400}\bcatch\s*\{/;
const PLACEMENT_FALLBACK = /byPlacement\s*(?:\?\.|\.)(?:\w+|\s*\[[^\]]+\])\s*(?:\?\.|\.)\s*length\s*\?[^:]+:\s*channels\b/;

export function lintSite(root = process.cwd(), { delivery = false } = {}) {
  const errors = [];
  const files = walk(root);
  const manifest = existsSync(join(root, "joorchin/contracts/native-scaffold.json")) ? JSON.parse(readFileSync(join(root, "joorchin/contracts/native-scaffold.json"), "utf8")) : {};
  const scaffold = new Set(manifest.scaffoldFiles ?? Object.keys(manifest.files ?? {}));
  const read = (path) => readFileSync(join(root, path), "utf8");
  const authored = files.filter((f) => /^src\/.+\.(?:jsx?|tsx?|css)$/.test(f) && !f.startsWith("src/api/") && !scaffold.has(f));
  const models = existsSync(join(root, "joorchin/models.json")) ? JSON.parse(read("joorchin/models.json")) : [];
  const declared = new Map(models.map((m) => [m.name.toLowerCase(), m]));

  const defined = new Set();
  for (const file of files.filter((f) => f.endsWith(".css") && f.startsWith("src/"))) for (const m of read(file).matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) defined.add(m[1]);
  for (const file of files.filter((f) => /^src\/.+\.(?:jsx?|tsx?)$/.test(f))) for (const m of read(file).matchAll(/["'`](--[A-Za-z0-9_-]+)["'`]\s*:/g)) defined.add(m[1]);

  const used = new Set();
  const usedPlugins = new Set();
  for (const file of authored) {
    const text = read(file);
    for (const [pattern, what] of CONTACT) if (pattern.test(text)) errors.push(`${file}: hard-coded ${what}. Contact data comes from the contact-info plugin (@/api/plugins/contact-info), never source`);
    if (/\.(?:jsx?|tsx?)$/.test(file)) {
      for (const m of text.matchAll(ENTITY_CALL)) {
        used.add(m[1].toLowerCase());
        if (!declared.has(m[1].toLowerCase())) errors.push(`${file}: model "${m[1]}" is not declared in joorchin/models.json`);
      }
      for (const m of text.matchAll(PLUGIN_IMPORT)) usedPlugins.add(m[1]);
      for (const m of text.matchAll(PLUGIN_CALL)) usedPlugins.add(m[1]);
      if (PLACEMENT_FALLBACK.test(text)) errors.push(`${file}: do not fall back from byPlacement[placement] to all channels; render only the channels assigned to that placement`);
      if (SILENT_WRITE_CATCH.test(text)) errors.push(`${file}: catch block around a backend write must capture and surface the error instead of ignoring it`);
      if (/from\s+["']@\/api\/backoffice\//.test(text) && !DASHBOARD.test(file)) errors.push(`${file}: back-office SDK imported outside the dashboard (src/pages/Dashboard/**, src/pages/Admin/**, src/components/dashboard/**)`);
    }
    for (const m of text.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)\s*(,)?/g))
      if (!m[2] && !defined.has(m[1]) && !/^--(?:radix|tw|vaul|sonner)-/.test(m[1])) errors.push(`${file}: CSS variable ${m[1]} is not defined anywhere, so the style resolves to nothing. Use a Tailwind token such as bg-background or text-foreground`);
  }
  for (const [name, model] of declared) {
    if (!used.has(name)) errors.push(`joorchin/models.json: model "${name}" is declared but no page or component reads or writes it`);
    const perms = model.schemaDefinition?.permissions ?? {};
    for (const action of ["create", "update", "delete"]) {
      if (perms[action]?.public === true) {
        errors.push(`joorchin/models.json: ${name}.permissions.${action}.public cannot be true — generic model writes require a signed-in session. Use the forms or bookings plugin for signed-out submissions`);
      }
    }
    const order = model.schemaDefinition?.properties?.sortOrder;
    if (order && order.index !== true) errors.push(`joorchin/models.json: ${name}.sortOrder must set "index": true to sort on the server`);
  }
  const plugins = existsSync(join(root, "joorchin/plugins.json")) ? JSON.parse(read("joorchin/plugins.json")).plugins ?? [] : [];
  for (const id of plugins) {
    if (!IMPLICIT_PLUGINS.has(id) && !usedPlugins.has(id)) {
      errors.push(`joorchin/plugins.json: plugin "${id}" is declared but no page or component imports or calls it`);
    }
  }
  const pages = files.filter((f) => /^src\/pages\/.+\.jsx$/.test(f) && !scaffold.has(f));
  const untouchedStarter = models.length === 0 && plugins.length === 0 && pages.every((f) => f === "src/pages/Home.jsx");
  if (delivery || !untouchedStarter) {
    for (const doc of ["JOORCHIN_INTEGRATION.md", "DESIGN.md"]) {
      if (!existsSync(join(root, doc)) || !read(doc).trim()) {
        if (delivery) errors.push(`${doc} is required for delivery`);
      } else if (/TODO\(agent\)/.test(read(doc))) {
        errors.push(`${doc} still contains TODO(agent) placeholders; fill it in and remove every marker`);
      }
    }
    if (delivery && existsSync(join(root, "JOORCHIN_INTEGRATION.md"))) {
      const report = read("JOORCHIN_INTEGRATION.md");
      for (const heading of ["Models and initial records", "Plugins", "Permissions", "Managed images", "Dashboard", "Verification evidence", "Not verified"]) {
        const section = report.split(/^## /m).find((s) => s.startsWith(heading + "\n") || s.startsWith(heading + "\r\n"));
        if (!section?.slice(heading.length).trim()) errors.push(`JOORCHIN_INTEGRATION.md needs a completed "${heading}" section`);
      }
    }
  }
  return errors;
}
