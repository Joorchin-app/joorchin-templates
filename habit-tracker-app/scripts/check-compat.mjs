import { validateRepositoryCompatibility } from "../joorchin/contracts/compatibility.mjs";
import { readProject } from "./project-contract.mjs";
readProject();
const errors = validateRepositoryCompatibility(process.cwd());
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log("PASS: runtime, source assets and protected scaffold compatibility");
