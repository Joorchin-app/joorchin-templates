import { test } from "node:test";
import assert from "node:assert/strict";
import { cpSync, mkdtempSync, rmSync, writeFileSync, readFileSync } from "node:fs";
import { execFileSync } from "node:child_process";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { readProject } from "./project-contract.mjs";

test("the example model satisfies the models contract", () => {
  const root = mkdtempSync(join(tmpdir(), "examples-contract-"));
  try {
    cpSync("joorchin", join(root, "joorchin"), { recursive: true });
    cpSync("public", join(root, "public"), { recursive: true });
    cpSync("examples/projects/models.json", join(root, "joorchin/models.json"));
    assert.equal(readProject(root).models[0].name, "project");
  } finally { rmSync(root, { recursive: true, force: true }); }
});

test("example pages typecheck against the delivered SDK", () => {
  const dir = mkdtempSync(join(tmpdir(), "examples-types-"));
  const config = join(dir, "jsconfig.json");
  const root = process.cwd();
  const base = JSON.parse(readFileSync("jsconfig.json", "utf8"));
  // Outside the repository so parallel tests that copy the project never see it.
  writeFileSync(config, JSON.stringify({
    ...base,
    compilerOptions: { ...base.compilerOptions, checkJs: true, skipLibCheck: true, paths: { "@/*": [`${root}/src/*`], "*": [`${root}/*`] }, typeRoots: [`${root}/node_modules/@types`] },
    include: [`${root}/examples`],
  }));
  try {
    execFileSync(join(root, "node_modules/.bin/tsrs"), ["--noEmit", "-p", config], { stdio: "pipe", cwd: root });
  } catch (error) {
    assert.fail(String(error.stdout || error.message));
  } finally { rmSync(dir, { recursive: true, force: true }); }
});
