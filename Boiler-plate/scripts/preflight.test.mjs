import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { checkRelease, manifestRevision, selectTarget } from "./preflight.mjs";

const path = "joorchin/contracts/native-scaffold.json";
const manifest = JSON.parse(readFileSync(path, "utf8"));
const other = "0".repeat(64);

test("the exported revision authenticates the protected file list and scripts against an external pin", () => {
  assert.equal(manifestRevision(manifest), manifest.revision);
  assert.throws(() => manifestRevision({ ...manifest, files: {} }), /digest mismatch/);
  assert.throws(() => manifestRevision({ ...manifest, scripts: {} }), /digest mismatch/);
  assert.throws(() => checkRelease(process.cwd(), other), /Expected 0+, bundled [a-f0-9]+, declared/);
  assert.throws(() => checkRelease(process.cwd(), "latest"), /SHA-256/);
  checkRelease(process.cwd(), manifest.revision);
});

test("target selection honors explicit sources and never silently falls back to the bundled manifest", () => {
  const env = { JOORCHIN_NATIVE_REVISION: other };
  assert.equal(selectTarget(["--manifest", path], env, "missing").revision, manifest.revision);
  assert.equal(selectTarget([], env, "missing").revision, other);
  assert.throws(() => selectTarget([], {}, "missing"), /No target release/);
  assert.throws(() => selectTarget(["--manifest"], env, path), /Usage/);
});
