#!/usr/bin/env node
/**
 * check-compat — معادل `pnpm check:joorchin` در مخزن J-T
 * (https://github.com/tahalahij/J-T)
 *
 * قراردادی که چک می‌شود:
 *  START_HERE.md بند ۳ : بدون مسیر ریشه‌ای هاردکد (asset() از joorchin.ts)
 *  START_HERE.md بند ۵ : پیکربندی فقط از src/lib/joorchin.ts + VITE_APP_ID
 *  START_HERE.md بند ۶ : پیام راه‌اندازی هنگام نبود پیکربندی
 *  START_HERE.md بند ۷ : بدون رمز در NEXT_PUBLIC_* / VITE_*
 *  START_HERE.md بند ۹ : js-tiktoken در dependencies
 *  FINDINGS #2/#4     : پایهٔ مسیر (VITE_BASE / basePath) و بدون src="/images/..."
 *  FINDINGS #5        : بدون vite-plugin-singlefile
 *
 * اجرا: node scripts/check-compat.mjs   (خروجی 0 = قبول)
 */
import { readFileSync, readdirSync, existsSync, statSync } from "node:fs";
import { join, relative } from "node:path";

const root = process.cwd();
const failures = [];
const warnings = [];
const passes = [];

function ok(label) {
  passes.push(label);
}
function fail(label, detail) {
  failures.push({ label, detail });
}
function warn(label, detail) {
  warnings.push({ label, detail });
}

/** فایل‌های قابل بررسی */
function walk(dir, out = []) {
  let entries = [];
  try {
    entries = readdirSync(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const e of entries) {
    if (["node_modules", ".next", ".git", "dist", "coverage", "out"].includes(e.name)) continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) walk(full, out);
    else if (/\.(ts|tsx|js|jsx|mjs|json|css)$/.test(e.name)) out.push(full);
  }
  return out;
}

const files = [...walk(join(root, "src")), ...walk(join(root, "public"))];
const roots = ["package.json", "next.config.ts", "tsconfig.json"]
  .map((f) => join(root, f))
  .filter(existsSync);
const all = [...files, ...roots];

function scan(re, { label, exclude = [] }) {
  const hits = [];
  for (const file of all) {
    const rel = relative(root, file);
    if (exclude.some((x) => rel.includes(x))) continue;
    const text = readFileSync(file, "utf8");
    const lines = text.split("\n");
    lines.forEach((line, i) => {
      const t = line.trim();
      // کامنت‌ها را نادیده بگیر (مثلاً جایگزینِ «src=\"/...»" داخل docblock)
      if (t.startsWith("//") || t.startsWith("*") || t.startsWith("/*")) return;
      if (re.test(line)) hits.push(`${rel}:${i + 1} → ${t.slice(0, 120)}`);
      re.lastIndex = 0;
    });
  }
  if (hits.length) fail(label, hits.join("\n"));
  else ok(label);
}

// ۳ / FINDINGS #4 — بدون مسیر ریشه‌ای هاردکد
scan(/\ssrc=["'`]\/(?!\/)/, { label: "no hardcoded root src=\"...\" (use asset())" });
scan(/url\(\s*["']?\/(?!\/)/, { label: "no root-absolute url(/...)" });
scan(/["'`]\/images\/[^"'`]*\.(jpg|jpeg|png|webp|svg|gif|avif)/, {
  label: "no literal \"/images/...\" (use asset(\"images/...\"))",
});
scan(/["'`]\/(sw\.js|manifest\.json)["'`]/, { label: "no literal \"/sw.js\" or \"/manifest.json\"" });
scan(/register\(\s*["'`]\/sw\.js/, { label: "service worker registered through asset()" });

// ۵ — پیکربندی فقط از joorchin.ts و با نام درست
const joorchinPath = join(root, "src/lib/joorchin.ts");
if (existsSync(joorchinPath)) {
  const text = readFileSync(joorchinPath, "utf8");
  const required = [
    ["VITE_APP_ID", "reads VITE_APP_ID (Joorchin-injected)"],
    ["asset", "exports asset()"],
    ["joorchinStatus", "exports joorchinStatus()"],
    ["SETUP_MESSAGE", "exports SETUP_MESSAGE (rule 6)"],
    ["VITE_BASE", "reads VITE_BASE (base path)"],
  ];
  for (const [needle, label] of required) {
    text.includes(needle) ? ok(`joorchin.ts ${label}`) : fail(`joorchin.ts ${label}`);
  }
} else {
  fail("src/lib/joorchin.ts exists");
}

// SDK فقط از ماژول پیکربندی
const sdkHits = files
  .filter((f) => !f.endsWith("joorchin.ts"))
  .filter((f) => readFileSync(f, "utf8").includes("@joorchin/client-sdk"));
sdkHits.length
  ? fail("@joorchin/client-sdk imported only from src/lib/joorchin.ts", sdkHits.map((f) => relative(root, f)).join("\n"))
  : ok("@joorchin/client-sdk imported only from src/lib/joorchin.ts");

// ۲ / FINDINGS #2 — پایهٔ مسیر
const nextCfg = existsSync(join(root, "next.config.ts"))
  ? readFileSync(join(root, "next.config.ts"), "utf8")
  : "";
nextCfg.includes("basePath") && nextCfg.includes("VITE_BASE")
  ? ok("next.config.ts honours VITE_BASE / NEXT_PUBLIC_BASE_PATH (basePath)")
  : fail("next.config.ts honours VITE_BASE / NEXT_PUBLIC_BASE_PATH (basePath)");

// ۹ / FINDINGS #6 — js-tiktoken
const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
deps["js-tiktoken"]
  ? ok(`js-tiktoken declared (${deps["js-tiktoken"]})`)
  : fail("js-tiktoken declared in dependencies (client-sdk 0.3.x imports it)");
deps["@joorchin/client-sdk"]
  ? ok(`@joorchin/client-sdk declared (${deps["@joorchin/client-sdk"]})`)
  : fail("@joorchin/client-sdk declared");

// FINDINGS #5 — بدون singlefile
const singlefile = all.filter((f) => readFileSync(f, "utf8").includes("vite-plugin-singlefile"));
singlefile.length
  ? fail("no vite-plugin-singlefile", singlefile.map((f) => relative(root, f)).join("\n"))
  : ok("no vite-plugin-singlefile");

// ۶ — پیام راه‌اندازی در UI
const setupUses = all.filter((f) => readFileSync(f, "utf8").includes("SetupNotice"));
setupUses.length
  ? ok("setup message component rendered (SetupNotice)")
  : fail("setup message component rendered (SetupNotice)");

// ۷ — رمز در متغیرهای عمومی
const publicEnv = [
  ...(existsSync(join(root, ".env.example")) ? [join(root, ".env.example")] : []),
  ...all.filter((f) => f.includes("next.config.ts")),
];
const secretRe =
  /(SECRET|PASSWORD|PRIVATE_KEY|API_KEY)[A-Z_]*\s*=\s*["']?([A-Za-z0-9+/=_-]{12,})/i;
let secretHit = null;
for (const f of publicEnv) {
  const lines = readFileSync(f, "utf8").split("\n");
  for (const line of lines) {
    const m = line.match(secretRe);
    if (m && !line.trim().startsWith("#")) {
      secretHit = `${relative(root, f)} → ${line.trim()}`;
      break;
    }
  }
  if (secretHit) break;
}
secretHit ? fail("no secrets in public env files", secretHit) : ok("no secrets in public env files");

// ۸ — manifest نسبی
const manifestPath = join(root, "public/manifest.json");
if (existsSync(manifestPath)) {
  const m = JSON.parse(readFileSync(manifestPath, "utf8"));
  const abs = [
    ...(String(m.start_url ?? "").startsWith("/") ? ["start_url"] : []),
    ...(String(m.scope ?? "").startsWith("/") ? ["scope"] : []),
    ...(m.icons ?? []).filter((i) => String(i.src).startsWith("/")).map((i) => `icon ${i.src}`),
  ];
  abs.length ? fail("manifest.json uses relative urls", abs.join(", ")) : ok("manifest.json uses relative urls");
} else {
  fail("public/manifest.json exists");
}

// گزارش
console.log("\n  Joorchin BYF compatibility check (J-T)\n");
for (const p of passes) console.log(`  \x1b[32m✓\x1b[0m ${p}`);
for (const w of warnings) console.log(`  \x1b[33m!\x1b[0m ${w.label} — ${w.detail}`);
for (const f of failures) {
  console.log(`  \x1b[31m✗\x1b[0m ${f.label}`);
  if (f.detail) console.log(String(f.detail).split("\n").map((l) => `      ${l}`).join("\n"));
}
console.log(
  `\n  ${passes.length} passed, ${failures.length} failed, ${warnings.length} warning(s)\n`,
);
if (failures.length) process.exit(1);
