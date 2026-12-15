import { test } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, sep } from 'node:path';
import { tmpdir } from 'node:os';
import { apply, plan, preview } from '../scripts/migrate-templates.mjs';
import { root } from '../scripts/check-templates.mjs';

const marker = 'joorchin/project.json';
const manifest = 'joorchin/contracts/native-scaffold.json';
function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), 'migration-test-'));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  cpSync(join(root, 'Boiler-plate'), dir, {
    recursive: true,
    filter: path => !['.git', 'dist', 'node_modules', 'starters'].includes(path.split(sep).at(-1)) && !path.endsWith('.tar.gz'),
  });
  return dir;
}

test('BYF restoration requires consent, preserves authored files and is idempotent', t => {
  const dir = fixture(t);
  const original = JSON.stringify({ contractVersion: 1, runtime: 'byf' });
  writeFileSync(join(dir, marker), original);
  const home = join(dir, 'src/pages/Home.jsx');
  const authored = readFileSync(home, 'utf8') + '\n// Owner customization\n';
  writeFileSync(home, authored);
  assert.throws(() => plan(dir), /explicit --restore-native/);
  const item = plan(dir, true);
  assert.deepEqual(item.changes.map(c => c.file), [marker]);
  preview(item);
  assert.equal(readFileSync(join(dir, marker), 'utf8'), original);
  apply([item]);
  assert.equal(JSON.parse(readFileSync(join(dir, marker))).runtime, 'native');
  assert.equal(readFileSync(home, 'utf8'), authored);
  assert.deepEqual(plan(dir).changes, []);
});

test('rejects a forged manifest, a mismatched declaration and an edited platform file', t => {
  const dir = fixture(t);
  const json = file => JSON.parse(readFileSync(join(dir, file)));
  const project = json(marker);
  writeFileSync(join(dir, marker), JSON.stringify({ ...project, scaffoldRevision: '0'.repeat(64) }));
  assert.throws(() => plan(dir), /Declared revision/);
  writeFileSync(join(dir, marker), JSON.stringify({ contractVersion: 1, runtime: 'byf' }));
  writeFileSync(join(dir, 'src/App.jsx'), 'edited');
  assert.throws(() => plan(dir, true), /Modified protected file/);
  const forged = json(manifest);
  delete forged.files['src/App.jsx'];
  writeFileSync(join(dir, manifest), JSON.stringify(forged));
  assert.throws(() => plan(dir, true), /digest mismatch/);
});

test('rollback preserves concurrent changes when a later file changes after preview', t => {
  const dir = fixture(t);
  const original = '{"contractVersion":1,"runtime":"byf"}';
  writeFileSync(join(dir, marker), original);
  const item = plan(dir, true);
  const file = 'owner.txt';
  item.changes.push({ file, before: null, after: Buffer.from('new') });
  writeFileSync(join(dir, file), 'concurrent edit');
  assert.throws(() => apply([item]), /Changed during migration/);
  assert.equal(readFileSync(join(dir, marker), 'utf8'), original);
  assert.equal(readFileSync(join(dir, file), 'utf8'), 'concurrent edit');
});

test('CLI only accepts selected registered template names', () => {
  for (const name of ['../other', 'missing-template', 'Boiler-plate']) {
    assert.throws(() => execFileSync(process.execPath, ['scripts/migrate-templates.mjs', name], {
      cwd: root, stdio: 'pipe', env: { ...process.env, JOORCHIN_NATIVE_REVISION: '' },
    }), /selected registered template/);
  }
});
