import { createHash } from "node:crypto";
import { readFileSync, existsSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { validateRepositoryCompatibility } from "../joorchin/contracts/compatibility.mjs";

const json = (path) => JSON.parse(readFileSync(path, "utf8"));
const revisionPattern = /^[a-f0-9]{64}$/;

// Recompute the platform exporter's digest. An external revision pins both
// the protected byte hashes and the required package scripts.
export function manifestRevision({ files, scripts, revision }) {
  const digest = createHash("sha256").update(JSON.stringify({ files, scripts })).digest("hex");
  if (!files || !scripts || typeof revision !== "string" || !revisionPattern.test(revision) || digest !== revision)
    throw new Error("Scaffold manifest digest mismatch. Restore the entire official release export.");
  return revision;
}

export function checkRelease(root, expected) {
  const manifest = json(join(root, "joorchin/contracts/native-scaffold.json"));
  const actual = manifestRevision(manifest);
  const project = json(join(root, "joorchin/project.json"));
  if (project.runtime !== "native") throw new Error("This starter requires runtime native.");
  if (typeof expected !== "string" || !revisionPattern.test(expected)) throw new Error("Provide a 64-character lowercase SHA-256 release revision.");
  if (project.scaffoldRevision !== actual || expected !== actual)
    throw new Error("Native scaffold mismatch. Expected " + expected + ", bundled " + actual +
      ", declared " + project.scaffoldRevision + ". Refresh the complete starter from the target release before editing.");
  // The imported validator reads its own manifest. Never check a different
  // directory against it without verifying that the manifests agree.
  if (manifestRevision(json(new URL("../joorchin/contracts/native-scaffold.json", import.meta.url))) !== expected)
    throw new Error("Validator and target release differ. Refresh the validator with the starter.");
  const errors = validateRepositoryCompatibility(root, { expectedRuntime: "native" });
  if (errors.length) throw new Error(errors.join("\n") + "\nRestore protected files byte-for-byte from release " + expected + " (LF text).");
}

export function selectTarget(args, env, pin) {
  if (args.length && (args.length !== 2 || args[0] !== "--manifest" || !args[1]))
    throw new Error("Usage: node scripts/preflight.mjs [--manifest /trusted/native-scaffold.json]");
  if (args.length) return { label: "supplied manifest", revision: manifestRevision(json(args[1])) };
  if (env.JOORCHIN_NATIVE_REVISION) return { label: "configured target", revision: env.JOORCHIN_NATIVE_REVISION };
  if (existsSync(pin)) {
    const { platformCommit, revision } = json(pin);
    return { label: "repository baseline " + platformCommit + " (deployment unconfirmed)", revision };
  }
  throw new Error(
    "No target release baseline found (standalone checkout has no ../../scripts/native-release.json). " +
    "Set JOORCHIN_NATIVE_REVISION=<64-hex-sha256> or run: node scripts/preflight.mjs --manifest /path/to/trusted/native-scaffold.json"
  );
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const target = selectTarget(process.argv.slice(2), process.env, new URL("../../scripts/native-release.json", import.meta.url));
    checkRelease(process.cwd(), target.revision);
    console.log("PASS: " + target.label + " matches " + target.revision + ". Hosted import and preview remain unverified.");
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
