#!/usr/bin/env node
// Static Joorchin BYF compatibility check. Source-level only: it does NOT prove
// the app builds, renders under /app/<id>/, or books against a backend.
// Output is per-capability, not a single "compatible" badge.
import { readFileSync, readdirSync, lstatSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

import { readProject } from "./project-contract.mjs";

const root = process.cwd();
readProject(root);
const SKIP = new Set(["node_modules", "dist", ".git", "coverage"]);
const results = [];
const add = (gate, ok, msg) => results.push({ gate, ok, msg });

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    if (SKIP.has(name)) continue;
    const p = join(dir, name);
    const st = lstatSync(p);
    if (st.isSymbolicLink()) out.push({ p, link: true, mode: st.mode });
    else if (st.isDirectory()) walk(p, out);
    else out.push({ p, mode: st.mode, size: st.size });
  }
  return out;
}
const files = walk(root);
const rel = (f) => relative(root, f.p);
const src = files.filter((f) => /^src\/.*\.(tsx?|jsx?|css|html)$/.test(rel(f)) || rel(f) === "index.html");
const read = (f) => readFileSync(f.p, "utf8");

const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));

add("lockfile", existsSync(join(root, "pnpm-lock.yaml")), "pnpm-lock.yaml committed");
add("lockfile", !existsSync(join(root, "package-lock.json")) && !existsSync(join(root, "yarn.lock")),
  "no package-lock.json / yarn.lock (platform installs with pnpm --frozen-lockfile)");
add("toolchain", /^pnpm@/.test(pkg.packageManager ?? ""), "packageManager pins pnpm");
add("scripts", Boolean(pkg.scripts?.dev && pkg.scripts?.build), "dev and build scripts exist");
const deps = { ...pkg.dependencies, ...pkg.devDependencies };
add("build", !("vite-plugin-singlefile" in deps), "no vite-plugin-singlefile");
add("sdk", "@joorchin/client-sdk" in deps ? "js-tiktoken" in deps : true,
  "js-tiktoken declared (client-sdk 0.3.x imports it without declaring it)");

const cfg = files.find((f) => /^vite\.config\.(ts|js|mjs)$/.test(rel(f)));
add("base", Boolean(cfg && /VITE_BASE/.test(read(cfg))), "vite.config reads VITE_BASE");

const appIdOk = src.some((f) => /VITE_APP_ID/.test(read(f)));
add("identity", appIdOk, "source reads VITE_APP_ID (Joorchin injects this name)");

const bad = [];
for (const f of src) {
  const t = read(f);
  if (rel(f) !== "src/lib/images.ts" && /["'`]\/?(?:\.\.?\/)*(?:public\/)?images\//.test(t))
    bad.push(`${rel(f)}: direct managed image reference (use image(key))`);
  if (/(?:src|href)=["'`]\/(?!\/)[^"'`]*["'`]/.test(t) && rel(f) !== "index.html")
    bad.push(`${rel(f)}: root-absolute src/href (use BASE_URL / asset())`);
  if (/url\(\s*["']?\/(?!\/)/.test(t)) bad.push(`${rel(f)}: root-absolute css url()`);
}
add("base", bad.length === 0, bad.length ? bad.join("; ") : "no root-absolute asset paths");

const envFiles = files.filter((f) => /(^|\/)\.env(\.|$)/.test(rel(f)) && !/\.(example|sample|template)$/.test(rel(f)));
add("artifact", envFiles.length === 0, envFiles.length ? `secret-bearing env files: ${envFiles.map(rel)}` : "no .env files");
add("artifact", !files.some((f) => f.link), "no symlinks");
const exec = files.filter((f) => !f.link && f.mode & 0o111 && /\.(tsx?|jsx?|css|html|json)$/.test(rel(f)));
add("artifact", exec.length === 0, exec.length ? `executable source files: ${exec.map(rel)}` : "no executable source files");
add("artifact", files.length <= 20000, `file count ${files.length} <= 20000`);

let failed = 0;
for (const r of results) {
  if (!r.ok) failed++;
  console.log(`${r.ok ? "PASS" : "FAIL"} [${r.gate}] ${r.msg}`);
}
console.log(failed ? `\n${failed} gate(s) failed. Not yet: build, preview-prefix render, backend setup, isolation.` : "\nsource gates passed. Still unproven: build, preview render, backend behaviour.");
process.exit(failed ? 1 : 0);
