import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cpSync, mkdtempSync, writeFileSync, readFileSync, rmSync, mkdirSync, existsSync } from 'node:fs';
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
  const assets = JSON.parse(readFileSync(join(root,'joorchin/assets.json')));
  assets.missingFixture = {file:'public/images/missing-fixture.png'};
  writeJson(root,'joorchin/assets.json',assets);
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
