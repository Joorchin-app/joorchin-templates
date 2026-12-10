import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, writeFileSync, readFileSync, rmSync, mkdirSync, existsSync, readdirSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { execFileSync } from 'node:child_process';
import { validateRepositoryCompatibility } from '../joorchin/contracts/compatibility.mjs';

function fixture(run) {
  const root = mkdtempSync(join(tmpdir(), 'native-contract-'));
  try {
    cpSync(process.cwd(), root, { recursive: true, filter: (path) => !path.split('/').some((part) => ['node_modules', '.git', 'dist', 'starters'].includes(part)) && !path.endsWith('.tar.gz') });
    run(root);
  } finally { rmSync(root, { recursive: true, force: true }); }
}
const writeJson = (root, path, data) => writeFileSync(join(root,path), JSON.stringify(data));
test('the unmodified native scaffold passes the trusted compatibility validator', () => {
  assert.deepEqual(validateRepositoryCompatibility(process.cwd()), []);
});
test('framework substitution, deleted contract and fake build scripts are rejected', () => {
  fixture((root) => {
    const pkg = JSON.parse(readFileSync(join(root,'package.json')));
    pkg.dependencies.next = '16.4.2'; pkg.dependencies.pg = '8.20.0'; pkg.scripts.build = 'echo passed';
    writeJson(root,'package.json',pkg); rmSync(join(root,'joorchin/project.json'));
    const errors = validateRepositoryCompatibility(root);
    assert.ok(errors.some((error) => error.includes('next')));
    assert.ok(errors.some((error) => error.includes('project.json')));
    assert.ok(errors.some((error) => error.includes('build')));
  });
});
test('editing platform files or forging the supplied hash file cannot pass a trusted validator', () => fixture((root) => {
  writeFileSync(join(root,'src/App.jsx'),'export default function App(){return null}');
  const supplied = JSON.parse(readFileSync(join(root,'joorchin/contracts/native-scaffold.json')));
  delete supplied.files['src/App.jsx']; writeJson(root,'joorchin/contracts/native-scaffold.json',supplied);
  assert.ok(validateRepositoryCompatibility(root).some((error) => error.includes('src/App.jsx')));
}));
test('server routes, missing images and undeclared static references fail', () => fixture((root) => {
  mkdirSync(join(root,'src/app/api/leads'),{recursive:true}); writeFileSync(join(root,'src/app/api/leads/route.ts'),'export const POST=()=>{};');
  rmSync(join(root,'public/images/sample.png'));
  writeFileSync(join(root,'src/pages/Broken.jsx'),'export default()=> <img src="images/not-exported.jpg"/>;');
  const errors = validateRepositoryCompatibility(root);
  assert.ok(errors.some((error) => error.includes('API routes')));
  assert.ok(errors.some((error) => error.includes('Declared image missing')));
  assert.ok(errors.some((error) => error.includes('Image reference has no file')));
}));
test('the exporter fails before producing an artifact when protected code is missing', () => fixture((root) => {
  rmSync(join(root,'src/main.jsx'));
  assert.throws(() => execFileSync(process.execPath,[join(process.cwd(),'scripts/export-source.mjs'),join(root,'rejected.tar.gz')],{cwd:root,stdio:'pipe'}));
  assert.ok(!existsSync(join(root,'rejected.tar.gz')));
}));
// Start from the scaffold, not the finished site's authored source, so these
// regression tests stay independent of its pages, components, models and plugins.
function removeAuthoredSource(root, relative, scaffoldFiles) {
  for (const name of readdirSync(join(root, relative))) {
    const path = `${relative}/${name}`;
    if (path === 'src/api' || path.startsWith('src/api/')) continue;
    const info = lstatSync(join(root, path));
    if (info.isDirectory()) {
      removeAuthoredSource(root, path, scaffoldFiles);
    } else if (/\.(?:[jt]sx?|mjs|cjs)$/.test(path) && !scaffoldFiles.has(path)) {
      rmSync(join(root, path));
    }
  }
}
function pristine(root) {
  const manifest = JSON.parse(readFileSync(join(root,'joorchin/contracts/native-scaffold.json'),'utf8'));
  const scaffoldFiles = new Set([...Object.keys(manifest.files ?? {}), ...(manifest.scaffoldFiles ?? [])]);
  removeAuthoredSource(root, 'src', scaffoldFiles);
  rmSync(join(root,'src/pages'),{recursive:true,force:true}); mkdirSync(join(root,'src/pages'),{recursive:true});
  writeFileSync(join(root,'src/pages/Home.jsx'),'export default () => null;');
  writeJson(root,'joorchin/models.json',[]); writeJson(root,'joorchin/plugins.json',{plugins:[]});
}
test('bypassing the SDK (invented client, raw /api/v1, direct app id, undeclared plugin) is rejected', () => fixture((root) => {
  pristine(root);
  writeFileSync(join(root,'src/api/admin-client.js'),'export const x = 1;');
  writeFileSync(join(root,'src/pages/Leads.jsx'),'import { submitForm } from "@/api/plugins/forms";\nconst id = import.meta.env.VITE_APP_ID;\nexport default () => { fetch("/api/v1/apps/" + id + "/entities/lead"); return null; };');
  const errors = validateRepositoryCompatibility(root);
  assert.ok(errors.some((error) => error.includes('Hand-written API client')));
  assert.ok(errors.some((error) => error.includes('backend URLs')));
  assert.ok(errors.some((error) => error.includes('app id directly')));
  assert.ok(errors.some((error) => error.includes('without declaring it')));
}));
test('declaring a model that no page reads or writes is reported as not connected', () => fixture((root) => {
  pristine(root);
  writeJson(root,'joorchin/models.json',[{ name: 'lead', schemaDefinition: { properties: { name: { type: 'string' } } } }]);
  assert.ok(validateRepositoryCompatibility(root).some((error) => error.includes('not connected to the SDK')));
  writeFileSync(join(root,'src/pages/Leads.jsx'),'import { useEntityList } from "@/api/hooks";\nexport default () => { useEntityList("lead"); return null; };');
  assert.deepEqual(validateRepositoryCompatibility(root), []);
}));
