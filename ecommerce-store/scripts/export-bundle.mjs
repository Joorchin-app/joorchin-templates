import { execFileSync } from "node:child_process";
import { create } from "tar";
import { readFileSync, writeFileSync, mkdtempSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { createHash } from "node:crypto";
import { readProject } from "./project-contract.mjs";

const project = readProject();
const out = resolve(process.argv[2] || "joorchin-app.tar.gz");
if (!out.endsWith(".tar.gz")) throw new Error("Output must end in .tar.gz");
const dir = mkdtempSync(join(tmpdir(), "joorchin-export-"));
try {
  const source = join(dir, "source.tar.gz");
  execFileSync(process.execPath, ["scripts/export-source.mjs", source], { stdio: "inherit" });
  const bytes = readFileSync(source);
  const checksum = createHash("sha256").update(bytes).digest("hex");
  const packageJson = JSON.parse(readFileSync("package.json", "utf8"));
  const manifest = {
    bundleVersion: 3, kind: "app", sourceEnv: "development",
    sourceAppId: checksum.slice(0, 24), sourceAppName: packageJson.name,
    exportedAt: new Date(Number(process.env.SOURCE_DATE_EPOCH || 0) * 1000).toISOString(), assetMode: "none", dataEncoding: "json", includesData: false,
    counts: { sourceFiles: 0, entities: project.models.length, entityRows: 0, pluginRows: 0, assets: 0 },
    sourceChecksum: checksum,
    notes: "External repository bundle; declared images are ingested by the repository contract on import."
  };
  for (const [name, value] of Object.entries({ manifest, app: { name: packageJson.name, appMode: project.project.runtime === "native" ? "website" : "byf" }, entities: project.models })) {
    writeFileSync(join(dir, `${name}.json`), JSON.stringify(value) + "\n");
  }
  await create({ file: out, cwd: dir, gzip: true, portable: true, noMtime: true, noPax: true },
    ["manifest.json", "app.json", "entities.json", "source.tar.gz"]);
  if (statSync(out).size > 256 * 1024 * 1024) throw new Error("Bundle exceeds 256 MiB");
  console.log(`OK ${out}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
