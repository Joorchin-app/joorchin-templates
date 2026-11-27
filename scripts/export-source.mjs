#!/usr/bin/env node
// Deterministic source tarball for Joorchin "Source upload" (.tar.gz, <=64 MiB).
// Excludes node_modules, dist, .git, coverage and env files. Verifies the
// ARCHIVE (not the working directory) afterwards.
import { execFileSync } from "node:child_process";
import { statSync, mkdirSync } from "node:fs";

const out = process.argv[2] || "joorchin-source.tar.gz";
const MAX = 64 * 1024 * 1024;

execFileSync("tar", [
  "-czf", out,
  "--exclude=node_modules", "--exclude=dist", "--exclude=.git", "--exclude=coverage",
  "--exclude=.env", "--exclude=.env.*", "--exclude=*.tar.gz", "--exclude=.DS_Store",
  "."
], { env: { ...process.env, COPYFILE_DISABLE: "1" }, stdio: "inherit" });

const size = statSync(out).size;
const list = execFileSync("tar", ["-tzf", out], { encoding: "utf8" }).split("\n").filter(Boolean);
const problems = [];
if (size > MAX) problems.push(`archive ${size} bytes exceeds 64 MiB`);
if (list.length > 20000) problems.push(`${list.length} entries exceeds 20000`);
if (list.some((p) => /(^|\/)node_modules\//.test(p))) problems.push("node_modules in archive");
if (list.some((p) => /(^|\/)\.env(\.|$)/.test(p))) problems.push("env file in archive");
if (!list.some((p) => /(^|\/)pnpm-lock\.yaml$/.test(p))) problems.push("pnpm-lock.yaml missing");
if (problems.length) { console.error("FAIL:", problems.join("; ")); process.exit(1); }
console.log(`OK ${out}: ${list.length} entries, ${size} bytes`);
