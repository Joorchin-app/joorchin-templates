import Ajv from "ajv";
import { readFileSync, lstatSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const schemasDir = fileURLToPath(new URL("../joorchin/contracts/", import.meta.url));
const ajv = new Ajv({ allErrors: true, strict: false });
const catalog = new Set(JSON.parse(readFileSync(join(schemasDir, "plugin-catalog.json"), "utf8")).map(({ id }) => id));
const validators = Object.fromEntries(["project", "models", "assets", "plugins"].map((name) => [name,
  ajv.compile(JSON.parse(readFileSync(join(schemasDir, `${name}.schema.json`), "utf8")))
]));

export function readProject(root = process.cwd()) {
  const values = {};
  for (const name of Object.keys(validators)) {
    const file = join(root, "joorchin", `${name}.json`);
    const value = JSON.parse(readFileSync(file, "utf8"));
    if (!validators[name](value)) throw new Error(`${file}: ${ajv.errorsText(validators[name].errors)}`);
    values[name] = value;
  }
  const plugins = new Set();
  for (const id of values.plugins.plugins) {
    if (!catalog.has(id)) throw new Error("Unknown plugin id in joorchin/plugins.json: " + id);
    if (plugins.has(id)) throw new Error("Duplicate plugin id in joorchin/plugins.json: " + id);
    plugins.add(id);
  }
  const names = new Set();
  for (const model of values.models) {
    if (["constructor", "prototype"].includes(model.name)) throw new Error("Reserved model name");
    const name = model.name.toLowerCase();
    if (names.has(name)) throw new Error(`Duplicate model: ${name}`);
    names.add(name);
    for (const field of model.schemaDefinition.required ?? []) {
      if (!Object.hasOwn(model.schemaDefinition.properties, field)) throw new Error(`Unknown required field: ${field}`);
    }
  }
  for (const model of values.models) {
    for (const field of Object.values(model.schemaDefinition.properties)) {
      if (field.relationTarget && !names.has(field.relationTarget.toLowerCase())) throw new Error(`Unknown relation: ${field.relationTarget}`);
    }
  }
  for (const [key, { file }] of Object.entries(values.assets)) {
    if (["constructor", "prototype"].includes(key)) throw new Error("Reserved image key");
    const path = resolve(root, file);
    for (let current = path; current !== resolve(root); current = resolve(current, "..")) {
      if (lstatSync(current).isSymbolicLink()) throw new Error(`Symlink in image path: ${file}`);
    }
    const info = lstatSync(path);
    if (!info.isFile() || !info.size || info.size > 50 * 1024 * 1024) throw new Error(`Invalid image: ${key}`);
  }
  return values;
}
