import { readFileSync } from "node:fs";
import { validateRepositoryCompatibility } from "../joorchin/contracts/compatibility.mjs";
import { checkInternalLinks } from "./internal-links.mjs";
import { readProject } from "./project-contract.mjs";
import { lintSite } from "./site-lint.mjs";
readProject();
const errors = validateRepositoryCompatibility(process.cwd(), { expectedRuntime: "native" });
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
const manifest = JSON.parse(readFileSync("joorchin/contracts/native-scaffold.json", "utf8"));
const linkErrors = checkInternalLinks(process.cwd(), manifest.files);
if (linkErrors.length) { console.error(linkErrors.join("\n")); process.exit(1); }
const siteErrors = lintSite(process.cwd(), { delivery: process.argv.includes("--delivery") });
if (siteErrors.length) { console.error(siteErrors.join("\n")); process.exit(1); }
console.log("PASS: local native scaffold, declarations, assets, internal links and site wiring. Run preflight for release compatibility.");
