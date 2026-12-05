import { readFileSync } from "node:fs";
import { validateRepositoryCompatibility } from "../joorchin/contracts/compatibility.mjs";
import { checkInternalLinks } from "./internal-links.mjs";
import { readProject } from "./project-contract.mjs";
readProject();
const errors = validateRepositoryCompatibility(process.cwd());
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
const manifest = JSON.parse(readFileSync("joorchin/contracts/native-scaffold.json", "utf8"));
const linkErrors = checkInternalLinks(process.cwd(), manifest.files);
if (linkErrors.length) { console.error(linkErrors.join("\n")); process.exit(1); }
console.log("PASS: runtime, source assets, protected scaffold compatibility and internal links");
