#!/usr/bin/env node
import { create, list } from "tar";
import { statSync } from "node:fs";
import { resolve } from "node:path";
import { readProject } from "./project-contract.mjs";

readProject();
const out = resolve(process.argv[2] || "joorchin-source.tar.gz");
if (!out.endsWith(".tar.gz")) throw new Error("Output must end in .tar.gz");
const skip = new Set(["node_modules", "dist", ".git", "coverage", ".DS_Store"]);
const filter = (path) => !path.split("/").some((part) => skip.has(part) || /^\.env(?:\.|$)/.test(part)) && !path.endsWith(".tar.gz");
await create({ file: out, gzip: true, portable: true, noMtime: true, noPax: true,
  filter: (path, stat) => {
    if (!filter(path)) return false;
    if (stat?.isSymbolicLink()) throw new Error(`Symlink cannot be exported: ${path}`);
    return true;
  }
}, ["."]);
const entries = [];
await list({ file: out, onReadEntry: (entry) => entries.push({ path: entry.path, size: entry.size, type: entry.type }) });
if (statSync(out).size > 64 * 1024 * 1024) throw new Error("Source archive exceeds 64 MiB");
if (entries.length > 20000 || entries.reduce((sum, entry) => sum + entry.size, 0) > 256 * 1024 * 1024) throw new Error("Source exceeds unpacked limits");
if (entries.some((entry) => !["File", "Directory"].includes(entry.type))) throw new Error("Archive contains links or special entries");
if (!entries.some((entry) => entry.path === "./pnpm-lock.yaml")) throw new Error("Lockfile missing from archive");
console.log(`OK ${out}: ${entries.length} entries, ${statSync(out).size} bytes`);
