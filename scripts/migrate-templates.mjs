#!/usr/bin/env node
import { createHash } from 'node:crypto';
import { existsSync, lstatSync, readFileSync, writeFileSync, unlinkSync, mkdirSync, cpSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve, sep } from 'node:path';
import { parseArgs } from 'node:util';
import { fileURLToPath } from 'node:url';
import { checkRelease, manifestRevision, selectTarget } from '../Boiler-plate/scripts/preflight.mjs';
import { readProject } from '../Boiler-plate/scripts/project-contract.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const starter = join(root, 'Boiler-plate');
const marker = 'joorchin/project.json';
const manifest = 'joorchin/contracts/native-scaffold.json';
const read = file => JSON.parse(readFileSync(file, 'utf8'));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const target = read(join(starter, manifest));
// Only reviewed historical digests may authorize replacement. The app's
// manifest is untrusted until its complete file/script digest matches.
const previous = new Set([
  '13446e7c62705354c729dc6b82002a7252c7ea9534b90750c5ee27c31d6091af',
  '3a3552ba744cd27890a2d49e7772f9d05207cdb254d89d301296fb0634612528',
]);

function safeFile(dir, file) {
  if (lstatSync(dir).isSymbolicLink()) throw Error('Symlinked template directory');
  let path = dir;
  for (const part of file.split('/')) {
    if (!part || part === '.' || part === '..' || /[\\:]/.test(part)) throw Error('Unsafe path: ' + file);
    path = join(path, part);
    if (lstatSync(path, { throwIfNoEntry: false })?.isSymbolicLink()) throw Error('Symlink: ' + file);
  }
  return path;
}

export function plan(dir, restoreNative = false) {
  const project = read(safeFile(dir, marker));
  const source = read(safeFile(dir, manifest));
  const revision = manifestRevision(source);
  if (!previous.has(revision) && revision !== target.revision) throw Error('Unreviewed source revision ' + revision);
  const byf = project.runtime === 'byf';
  if (byf && !restoreNative) throw Error('BYF requires explicit --restore-native <name>');
  if (!byf && project.runtime !== 'native') throw Error('Unknown source runtime');
  if ((!byf || project.scaffoldRevision !== undefined) && project.scaffoldRevision !== revision)
    throw Error('Declared revision differs from bundled manifest');
  const changes = [];
  function replace(file, after) {
    const path = safeFile(dir, file);
    const before = existsSync(path) ? readFileSync(path) : null;
    if (!before?.equals(after)) {
      if (before && lstatSync(path).nlink !== 1) throw Error('Linked file: ' + file);
      changes.push({ file, before, after });
    }
  }
  for (const [file, expected] of Object.entries(source.files)) {
    const path = safeFile(dir, file);
    const actual = hash(readFileSync(path));
    // A native app may already contain part of the target release. BYF
    // restoration always requires an exact match to the prior native scaffold.
    if (actual !== expected && (byf || actual !== target.files[file]))
      throw Error('Modified protected file: ' + file);
  }
  for (const [file, expected] of Object.entries(target.files)) {
    const path = safeFile(dir, file);
    if (!Object.hasOwn(source.files, file) && existsSync(path) && hash(readFileSync(path)) !== expected)
      throw Error('New protected path would replace an authored file: ' + file);
    if (source.files[file] !== expected) replace(file, readFileSync(join(starter, file)));
  }
  // Retired paths stay in place. They may now be application-owned.
  if (revision !== target.revision) replace(manifest, readFileSync(join(starter, manifest)));
  if (byf || revision !== target.revision) {
    replace(marker, Buffer.from(JSON.stringify({ ...project, runtime: 'native', scaffoldRevision: target.revision }) + '\n'));
  }
  return { dir, revision, runtime: project.runtime, changes };
}

function validate(dir) {
  checkRelease(dir, target.revision);
  readProject(dir);
}

export function preview({ dir, changes }) {
  if (!changes.length) return validate(dir);
  const scratch = mkdtempSync(join(tmpdir(), 'native-migration-'));
  const ignored = new Set(['.git', 'node_modules', 'dist', 'coverage', '.cache', 'starters']);
  try {
    cpSync(dir, scratch, { recursive: true, filter: path => {
      const name = path.split(sep).at(-1);
      if (ignored.has(name) || name.startsWith('.env') || name.endsWith('.tar.gz')) return false;
      if (lstatSync(path).isSymbolicLink()) throw Error('Symlink: ' + path);
      return true;
    } });
    for (const { file, after } of changes) {
      mkdirSync(dirname(join(scratch, file)), { recursive: true });
      writeFileSync(join(scratch, file), after);
    }
    validate(scratch);
  } finally {
    rmSync(scratch, { recursive: true, force: true });
  }
}

export function apply(plans) {
  const written = [];
  try {
    for (const { dir, changes } of plans) {
      for (const { file, before, after } of changes) {
        const path = safeFile(dir, file);
        const changed = before
          ? lstatSync(path).nlink !== 1 || !readFileSync(path).equals(before)
          : existsSync(path);
        if (changed) throw Error('Changed during migration: ' + path);
        mkdirSync(dirname(path), { recursive: true });
        written.push({ path, before });
        writeFileSync(path, after);
      }
      validate(dir);
    }
  } catch (error) {
    const failures = [];
    for (const { path, before } of written.reverse()) {
      try {
        if (before) writeFileSync(path, before);
        else if (existsSync(path)) unlinkSync(path);
      } catch (rollbackError) {
        failures.push(rollbackError);
      }
    }
    if (failures.length) throw new AggregateError([error, ...failures], 'Migration failed and rollback was incomplete');
    throw error;
  }
}

function main() {
  const { values, positionals } = parseArgs({ allowPositionals: true, options: {
    apply: { type: 'boolean' }, json: { type: 'boolean' },
    'restore-native': { type: 'string', multiple: true, default: [] },
  } });
  const pin = selectTarget([], process.env, join(root, 'scripts/native-release.json'));
  checkRelease(starter, pin.revision);
  const names = read(join(root, 'templates.json')).map(t => t.path).filter(name => name !== 'Boiler-plate');
  const selected = positionals.length ? positionals : names;
  if (new Set(names.map(name => name.toLowerCase())).size !== names.length ||
      new Set(selected).size !== selected.length) throw Error('Duplicate template name');
  for (const name of [...selected, ...values['restore-native']]) {
    if (!/^[a-z0-9][a-z0-9_-]*$/i.test(name) || !names.includes(name) || !selected.includes(name))
      throw Error('Expected a selected registered template: ' + name);
  }
  const plans = [];
  const report = selected.map(name => {
    try {
      const item = plan(join(root, name), values['restore-native'].includes(name));
      preview(item);
      plans.push(item);
      return { name, runtime: item.runtime, from: item.revision, status: item.changes.length ? 'ready' : 'current',
        files: item.changes.map(c => c.file) };
    } catch (error) {
      return { name, status: 'blocked', reason: error.message };
    }
  });
  const blocked = plans.length !== selected.length;
  if (values.apply && !blocked) {
    apply(plans);
    for (const row of report) if (row.status === 'ready') row.status = 'migrated';
  }
  if (values.json) console.log(JSON.stringify({ target: pin, report }, null, 2));
  else {
    console.log(pin.label + ': ' + pin.revision);
    for (const row of report) console.log(row.name, row.status, row.reason ?? row.files.join(', '));
    if (blocked) console.error('Conflicts detected. No templates written.');
    else if (!values.apply) console.log('Dry run. Use --apply to write reviewed changes.');
  }
  if (blocked) process.exitCode = 1;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
