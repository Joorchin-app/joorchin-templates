#!/usr/bin/env node
/**
 * export-source — معادل `pnpm export:joorchin` در مخزن J-T
 * فایل `joorchin-source.tar.gz` را می‌سازد (Joorchin فقط tar.gz می‌پذیرد؛ zip نه).
 *
 * محدودیت‌های ایمپورت (docs/FLOW.md): حداکثر ۶۴MiB، ≤۲۰۰۰۰ فایل،
 * فایل‌های .env رد می‌شوند و node_modules / dist / .git / coverage حذف می‌شوند.
 *
 * اجرا: node scripts/export-source.mjs
 */
import { execFileSync } from "node:child_process";
import { existsSync, statSync, readdirSync, rmSync, renameSync } from "node:fs";
import { join } from "node:path";
import { tmpdir } from "node:os";

const root = process.cwd();
const out = join(root, "joorchin-source.tar.gz");
// آرشیو باید بیرون از درخت ساخته شود تا tar خطای «file changed as we read it» ندهد
const staging = join(tmpdir(), `joorchin-source-${process.pid}.tar.gz`);

const EXCLUDES = [
  "--exclude=./node_modules",
  "--exclude=./.next",
  "--exclude=./.git",
  "--exclude=./dist",
  "--exclude=./coverage",
  "--exclude=./joorchin-source.tar.gz",
  "--exclude=./.env",
  "--exclude=./.env.*",
  "--exclude=./npm-debug.log*",
  "--exclude=./*.log",
];

// شمارش فایل‌ها برای رعایت سقف ۲۰۰۰۰
let count = 0;
function walk(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (["node_modules", ".next", ".git", "dist", "coverage"].includes(e.name)) continue;
    const full = join(dir, e.name);
    if (e.isDirectory()) walk(full);
    else count++;
  }
}
walk(root);
if (count > 20000) {
  console.error(`✗ ${count} files > 20000 limit — trim the source before exporting.`);
  process.exit(1);
}

if (existsSync(out)) rmSync(out);
if (existsSync(staging)) rmSync(staging);

try {
  execFileSync("tar", ["-czf", staging, ...EXCLUDES, "-C", root, "."], { stdio: "inherit" });
} catch (err) {
  console.error("✗ tar failed:", err.message);
  process.exit(1);
}
renameSync(staging, out);

const size = statSync(out).size;
const mib = (size / (1024 * 1024)).toFixed(2);
if (size > 64 * 1024 * 1024) {
  console.error(`✗ ${mib} MiB > 64 MiB limit`);
  process.exit(1);
}

console.log(`✓ joorchin-source.tar.gz written (${mib} MiB, ${count} files)`);
console.log("  Upload it in Joorchin Studio → Source settings → tar.gz, or connect the repo.");
