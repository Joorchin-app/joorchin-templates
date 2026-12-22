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
const stripComments = (source) => source.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:])\/\/.*$/gm, "$1");
const TOKEN_COLOR_PREFIXES = new Set(["bg", "text", "border", "ring", "from", "via", "to", "fill", "stroke", "outline", "divide", "decoration"]);
const BUILTIN_SEMANTIC_COLORS = new Set([
  "background", "foreground", "card", "card-foreground", "popover", "popover-foreground",
  "primary", "primary-foreground", "secondary", "secondary-foreground",
  "muted", "muted-foreground", "accent", "accent-foreground",
  "subtle", "subtle-foreground", "destructive", "destructive-foreground",
  "border", "input", "ring", "white", "black", "transparent", "current", "inherit",
]);
const BUILTIN_TAILWIND_RADII = new Set(["none", "xs", "sm", "md", "lg", "xl", "2xl", "3xl", "4xl", "full"]);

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
  const colorTokens = new Set(BUILTIN_SEMANTIC_COLORS);
  const radiusTokens = new Set(BUILTIN_TAILWIND_RADII);
  let hasThemeTokens = false;
  for (const file of files.filter((f) => f.endsWith(".css") && f.startsWith("src/"))) {
    const cssText = read(file);
    if (/@theme\b/.test(cssText)) hasThemeTokens = true;
    for (const m of cssText.matchAll(/(--[A-Za-z0-9_-]+)\s*:/g)) {
      defined.add(m[1]);
      if (m[1].startsWith("--color-")) colorTokens.add(m[1].slice("--color-".length));
      if (m[1].startsWith("--radius-")) radiusTokens.add(m[1].slice("--radius-".length));
    }
  }
  for (const file of files.filter((f) => /^src\/.+\.(?:jsx?|tsx?)$/.test(f))) for (const m of read(file).matchAll(/["'`](--[A-Za-z0-9_-]+)["'`]\s*:/g)) defined.add(m[1]);

  const used = new Set();
  const usedPlugins = new Set();
  let callsForgotPassword = false;
  let callsResetPassword = false;
  let cachesGetCart = false;
  const cartWriteFiles = [];
  for (const file of authored) {
    const rawText = read(file);
    if (/\.(?:jsx?|tsx?)$/.test(file)) {
      const code = stripComments(rawText);
      if (/\bforgotPassword\s*\(/.test(code)) callsForgotPassword = true;
      if (/\bresetPassword\s*\(/.test(code)) callsResetPassword = true;
      if (/\buseQuery\s*\([\s\S]{0,260}\bgetCart\b/.test(code)) cachesGetCart = true;
      if (/\baddToCart\s*\(/.test(code)) cartWriteFiles.push({ file, fn: "addToCart", code });
      if (/\bcheckout\s*\(/.test(code)) cartWriteFiles.push({ file, fn: "checkout", code });
    }
  }
  for (const file of authored) {
    const text = read(file);
    const code = /\.(?:jsx?|tsx?)$/.test(file) ? stripComments(text) : text;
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
      if (/\buseCheckoutPaymentMethods\s*\(\s*[^)\s]/.test(code)) {
        errors.push(`${file}: useCheckoutPaymentMethods() takes no parameters in this SDK revision; passed options (such as { enabled }) are silently ignored`);
      }
      if (/Layout\.jsx$/.test(file) && /\buseCustomerProfile\s*\(\s*\)/.test(code)) {
        errors.push(`${file}: useCustomerProfile() runs unconditionally on every route when called without { enabled }; gate it on APP_ID and hasAuthToken()`);
      }
      if (/\blistGateways\s*\(/.test(code) && !/\bAPP_ID\b/.test(code)) {
        errors.push(`${file}: listGateways() is called without guarding on APP_ID; guard it so standalone previews without VITE_APP_ID do not fire a failing request`);
      }
      if (/^src\/pages\/.+\/\[[^\]]+\]\.jsx$/.test(file) && /\buseParams\s*\(/.test(code) && (code.match(/\buseState\s*\(/g)?.length ?? 0) >= 3 && !/\buseEffect\s*\(/.test(code)) {
        const hasParamKey = /\bkey=\{\s*(?:id|slug|productId|itemId)\s*\}/.test(code);
        if (!hasParamKey) {
          errors.push(`${file}: dynamic detail page uses useParams() and multiple useState() hooks with no useEffect() or key={param} reset; state will persist across related-item navigation`);
        }
      }
      if (hasThemeTokens) {
        const unknownTokens = new Set();
        for (const m of code.matchAll(/\b(bg|text|border|ring|from|via|to|fill|stroke|outline|divide|decoration)-(surface-[A-Za-z0-9-]+)\b/g)) {
          if (TOKEN_COLOR_PREFIXES.has(m[1]) && !colorTokens.has(m[2])) unknownTokens.add(`${m[1]}-${m[2]}`);
        }
        for (const m of code.matchAll(/\brounded-(card|surface|control|pill|button|panel|box|chip|badge|input|modal)\b/g)) {
          if (!radiusTokens.has(m[1])) unknownTokens.add(`rounded-${m[1]}`);
        }
        for (const cls of unknownTokens) {
          errors.push(`${file}: Tailwind utility "${cls}" has no matching token in src/styles/*.css — Tailwind v4 drops it silently`);
        }
      }
    }
    for (const m of text.matchAll(/var\(\s*(--[A-Za-z0-9_-]+)\s*(,)?/g))
      if (!m[2] && !defined.has(m[1]) && !/^--(?:radix|tw|vaul|sonner)-/.test(m[1])) errors.push(`${file}: CSS variable ${m[1]} is not defined anywhere, so the style resolves to nothing. Use a Tailwind token such as bg-background or text-foreground`);
  }
  if (callsForgotPassword && !callsResetPassword) {
    errors.push("auth flow: forgotPassword() is called without resetPassword(); add a reset-password stage or page so visitors can complete password recovery");
  }
  if (cachesGetCart) {
    for (const { file, fn, code } of cartWriteFiles) {
      if (!/\binvalidateQueries\b|\buseCart\s*\(/.test(code)) {
        errors.push(`${file}: ${fn}() is called while getCart() is cached via useQuery, without invalidating the cart query — the header cart badge will stay stale`);
      }
    }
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
