#!/usr/bin/env node
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateRepositoryCompatibility } from '../Boiler-plate/joorchin/contracts/compatibility.mjs';
import { readProject } from '../Boiler-plate/scripts/project-contract.mjs';
import { checkRelease, selectTarget } from '../Boiler-plate/scripts/preflight.mjs';
export const root = fileURLToPath(new URL('../', import.meta.url));
export const templates = JSON.parse(readFileSync(resolve(root, 'templates.json'), 'utf8'));
export function checkTemplates() {
  const errors = [];
  try {
    const target = selectTarget([], process.env, resolve(root, 'scripts/native-release.json'));
    checkRelease(resolve(root, 'Boiler-plate'), target.revision);
  } catch (error) {
    return ['Boiler-plate: ' + error.message];
  }
  const paths = new Set();
  for (const entry of templates) {
    const dir = resolve(root, entry.path);
    if (paths.has(entry.path)) errors.push(`${entry.path}: duplicate registry entry`);
    paths.add(entry.path);
    if (entry.framework !== 'react-vite') errors.push(`${entry.path}: expected react-vite`);
    if (!existsSync(dir)) { errors.push(`${entry.path}: missing directory`); continue; }
    errors.push(...validateRepositoryCompatibility(dir, { expectedRuntime: "native" }).map(error => `${entry.path}: ${error}`));
    try { readProject(dir); } catch (error) { errors.push(`${entry.path}: ${error.message}`); }
  }
  return errors;
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const errors = checkTemplates();
  if (errors.length) { console.error(errors.join('\n')); process.exitCode = 1; }
  else console.log(`PASS: ${templates.length} native templates passed local checks against the selected baseline. Hosted imports remain unverified.`);
}
