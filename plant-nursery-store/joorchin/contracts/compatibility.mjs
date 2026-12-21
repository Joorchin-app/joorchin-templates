import { readFileSync, readdirSync, lstatSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';

const trusted = JSON.parse(readFileSync(new URL('./native-scaffold.json', import.meta.url), 'utf8'));
const skip = new Set(['node_modules', '.git', 'dist', '.next', 'coverage', 'starters', '.cache']);
const forbiddenDependencies = /^(?:next|nuxt|pg|drizzle-orm|prisma|@prisma\/client|express|fastify|vite-plugin-singlefile)$/;
const hash = (bytes) => createHash('sha256').update(bytes).digest('hex');

function filesUnder(root, relative = '', result = []) {
  for (const name of readdirSync(join(root, relative))) {
    if (skip.has(name)) continue;
    const path = relative ? `${relative}/${name}` : name;
    const info = lstatSync(join(root, path));
    if (info.isSymbolicLink()) throw new Error(`Symlinks are not permitted: ${path}`);
    if (info.isDirectory()) filesUnder(root, path, result);
    else if (info.isFile()) result.push(path);
  }
  return result;
}

function checkRuntime(root, files, pkg, errors) {
  const dependencies = { ...pkg.dependencies, ...pkg.devDependencies };
  for (const name of Object.keys(dependencies))
    if (forbiddenDependencies.test(name)) errors.push(`Unsupported server/framework dependency: ${name}`);
  for (const name of ['vite', 'react', 'react-dom'])
    if (!dependencies[name]) errors.push(`Required dependency missing: ${name}`);
  if (!/^pnpm@\d+\.\d+\.\d+$/.test(pkg.packageManager ?? '')) errors.push('packageManager must pin pnpm');
  if (!files.includes('pnpm-lock.yaml')) errors.push('pnpm-lock.yaml is required');
  if (files.some((path) => /^(?:package-lock\.json|yarn\.lock|next\.config\.|nuxt\.config\.|src\/app\/|src\/pages\/api\/)/.test(path)))
    errors.push('Server framework configuration, API routes or competing lockfiles are not permitted');
  if (!/^vite(?:\s|$)/.test(pkg.scripts?.dev ?? '')) errors.push('dev must start Vite');
  const build = (pkg.scripts?.build ?? '').split('&&').map((part) => part.trim());
  if (!/^vite build(?:\s|$)/.test(build.at(-1) ?? '') || build.slice(0, -1).some((part) => !['pnpm typecheck', 'pnpm check:joorchin', 'node scripts/check-compat.mjs'].includes(part)))
    errors.push('build must run supported checks followed by vite build');
  const index = files.includes('index.html') ? readFileSync(join(root, 'index.html'), 'utf8') : '';
  const entry = index.match(/<script\b[^>]*type=["']module["'][^>]*src=["']\/?([^"']+)["']/)?.[1];
  if (!entry || !files.includes(entry)) errors.push('index.html must load an existing source module');
  const configFile = files.find((path) => /^vite\.config\.[cm]?[jt]s$/.test(path));
  const config = configFile ? readFileSync(join(root, configFile), 'utf8') : '';
  if (!config.includes('VITE_BASE')) errors.push('Vite configuration must preserve VITE_BASE');
  if (/\bssr\s*:/.test(config)) errors.push('SSR configuration is not supported');
}


const authoredSource = /^src\/.+\.(?:[jt]sx?|mjs|cjs)$/;
const DELIVERED_PLUGIN_FILE = /^src\/api\/plugins\/[a-z0-9-]+(?:-contracts)?\.(?:js|d\.ts)$/;

// The platform delivers staff modules as JS/declaration pairs after import.
// Pin both files so an API client cannot pass just by borrowing a plugin name.
// @joorchin/backoffice-sdk 0.1.19 (see Boiler-plate/docs/PLATFORM_CHANGES.md).
const BACKOFFICE_PAIRS = new Map([
  ['accounting-sync', '143203a2dca6e3a0632d6d85bfcb5959f88a0d125272703c831c6176faa96456'],
  ['affiliate', 'dd15481709fd7cc17a1c24efc413dba3399a46872d16419d5bee1ab90dfe4f9a'],
  ['cms', '2489ffbbca46f5e11aba479ff2661f64919cd22af0f54fda99ed01253ef372a4'],
  ['comments', 'cc1169941a24e96a5157c856c79fdd6df94cf75d0867f787131543a48e72ff1e'],
  ['discounts', 'ebec2039d97d25621cd0e7357718fe1349d466fcf39157086e747b62c71d2224'],
  ['faq-kb', '2fa1d4ce5ed09af31e3546227cc0e30f711b4f919b78dd084ea1bb6ff5b8600a'],
  ['forms', '55b0cd404c939e317878c6169c35fd66b077dc5ed980970c3311183e6fdf504c'],
  ['inventory', 'f19cc5777c409bdb4c2529954ced31f09d5caf8155f459ed2bcef67b94814108'],
  ['listings', '0a6808703e1e73bf476032cd99ccf4907a97b3c9ae69ac2c2ca1a7afc107b318'],
  ['loyalty-club', 'd539dea9e30c2769e4e2e4f6bcf1bd0aab0b08321f749d69532378af48e4c8ef'],
  ['maps', '6f4ae2bf5099101f4fa9e9ea901ca60801d40a759506dab8bc4f972041b1b64f'],
  ['media', '9efd77774f1477adf9692df166eeb98b28411c6c052849c0eea62ff5c893c34b'],
  ['merchants', '4f83ef9211dea2868d9986d69a979a5b8c449c3bd906717bc2a84e808cb139d2'],
  ['moodian', 'd214089b75c8a726585f0627aa22aab8a10f78ae51e500122bf046a43c760062'],
  ['notifications', 'b361464d5f5f2d7ed2c6e6430af444e770a7daaf30a06ef88a9c971c4539f51b'],
  ['push', '5d70915de9fa59fa016ebdb7c7805b197ce67fcc26a72bc5bb4344475b8044b6'],
  ['restaurant-menu', 'bff6760159b9dd9354892432856b11617043036a20be52aacbb05617ba81cd46'],
  ['reviews', '1f30ab63a640a41d2d2e86cf168d57bac37ae36a78fa46265d1136d251a03ab5'],
  ['social', 'b5863dc1a1bb9ea8bf76f8f17e0f29ca4e276d9050cb2895bd5650527a37f0bb'],
  ['waitlist', '60dcb63e8afb9f4a08cee5e98fe07b0ba7714709413e73fda96cd6dda03f7834'],
  ['whatsapp', '708ee2ad6888c0e2c5b167491300e4af69d80897d2cd34709cea189548ca7dfe'],
]);

function includeBackofficeClients(root, files, scaffold) {
  const paths = new Set(files);
  for (const [id, expected] of BACKOFFICE_PAIRS) {
    const base = 'src/api/backoffice/' + id;
    const pair = [base + '.js', base + '.d.ts'];
    if (!pair.every((path) => paths.has(path))) continue;
    const contents = pair.map((path) => readFileSync(join(root, path), 'utf8').replaceAll('\r\n', '\n'));
    if (hash(contents.join('\0')) === expected) {
      for (const path of pair) scaffold.add(path);
    }
  }
}

function readJson(root, files, path, fallback) {
  if (!files.includes(path)) return fallback;
  try { return JSON.parse(readFileSync(join(root, path), 'utf8')); } catch { return fallback; }
}

/**
 * A native site reaches its backend only through the delivered SDK files. This
 * rejects the ways external builders bypass it: invented API clients, raw
 * `/api/v1` URLs, reading the app id directly, the BYF-only client package,
 * plugins that were never declared, and a site that declares data but never
 * calls the SDK.
 */
export function checkSdkWiring(root, files, pkg, errors, protectedFiles = trusted.files, scaffoldFiles = trusted.scaffoldFiles ?? []) {
  const scaffold = new Set(scaffoldFiles);
  includeBackofficeClients(root, files, scaffold);
  const dependencies = { ...pkg.dependencies, ...pkg.devDependencies };
  if (dependencies['@joorchin/client-sdk'])
    errors.push('@joorchin/client-sdk is for BYF apps; native sites use the delivered @/api/* files');
  for (const path of files)
    if (path.startsWith('src/api/') && !protectedFiles[path] && !scaffold.has(path) && !DELIVERED_PLUGIN_FILE.test(path))
      errors.push(`Hand-written API client is not permitted: ${path}. Use @/api/hooks, @/api/joorchin and @/api/plugins/*`);
  const plugins = readJson(root, files, 'joorchin/plugins.json', { plugins: [] }).plugins ?? [];
  const models = readJson(root, files, 'joorchin/models.json', []);
  const declared = new Set(plugins);
  let usesSdk = false;
  for (const path of files) {
    if (!authoredSource.test(path) || path.startsWith('src/api/') || protectedFiles[path] || scaffold.has(path)) continue;
    const text = readFileSync(join(root, path), 'utf8');
    if (/(?:from\s*|import\s*(?:\(\s*)?)["'](?:@\/|(?:\.\.\/|\.\/)+)api\/(?:hooks|joorchin|plugins\/)/.test(text)) usesSdk = true;
    if (/@joorchin\/client-sdk/.test(text)) errors.push(`Native sites must not import @joorchin/client-sdk: ${path}`);
    if (/\/api\/v1\b|https?:\/\/api\.joorchin\.ai\b/i.test(text)) errors.push(`Do not build backend URLs or call fetch on /api/v1 or api.joorchin.ai; use the SDK: ${path}`);
    if (/VITE_(?:JOORCHIN_)?APP_ID/.test(text)) errors.push(`Do not read the app id directly; the SDK supplies it: ${path}`);
    const pluginImports = /(?:from\s*|import\s*(?:\(\s*)?)["'](?:@\/|(?:\.\.\/|\.\/)+)api\/plugins\/([a-z0-9-]+)(?:\.js)?["']/g;
    const pluginCalls = /\b(?:usePluginList|usePluginRecord|usePluginMutation)\s*\(\s*["']([a-z0-9:_-]+)["']/g;
    for (const pattern of [pluginImports, pluginCalls]) {
      for (const [, id] of text.matchAll(pattern)) {
        if (!declared.has(id)) errors.push('Imports plugin "' + id + '" without declaring it in joorchin/plugins.json: ' + path);
      }
    }
  }
  for (const model of models) {
    const perms = model?.schemaDefinition?.permissions ?? {};
    for (const action of ['create', 'update', 'delete']) {
      if (perms[action]?.public === true) {
        errors.push(`joorchin/models.json: ${model.name}.permissions.${action}.public is not supported — generic model writes require a signed-in session. Use forms or bookings for signed-out submissions`);
      }
    }
  }
  if (!usesSdk && (models.length > 0 || declared.size > 0))
    errors.push('joorchin/models.json or plugins.json declares backend data, but no page or component imports @/api/hooks, @/api/joorchin or @/api/plugins/*. The site is not connected to the SDK');
}

function checkNative(root, files, pkg, declaration, errors) {
  if (declaration.scaffoldRevision !== trusted.revision) errors.push('Native scaffold revision mismatch. Expected ' + trusted.revision + ', received ' + declaration.scaffoldRevision + '. Refresh the entire starter from the target release.');
  for (const [path, expected] of Object.entries(trusted.files)) {
    if (!files.includes(path)) {
      errors.push(`Protected scaffold file changed or missing: ${path}`);
      continue;
    }
    const raw = readFileSync(join(root, path));
    if (hash(raw) !== expected) {
      const lf = Buffer.from(raw.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
      const hint = hash(lf) === expected ? ' (CRLF line endings detected; convert checkout to LF)' : '';
      errors.push(`Protected scaffold file changed or missing: ${path}${hint}`);
    }
  }
  if (pkg.dependencies?.['@joorchin/site-ui'] !== 'file:vendor/site-ui') errors.push('Native starter must retain the vendored site-ui dependency');
  if (!files.some((path) => /^src\/pages\/.+\.jsx$/.test(path))) errors.push('Native sites need a page under src/pages/*.jsx');
  for (const path of ['scripts/check-compat.mjs', 'scripts/export-source.mjs', 'scripts/export-bundle.mjs'])
    if (!files.includes(path)) errors.push(`Required native check/export script missing: ${path}`);
  for (const [name, expected] of Object.entries(trusted.scripts))
    if (pkg.scripts?.[name] !== expected) errors.push(`Native runtime script changed: ${name}`);
}

function checkImages(root, files, errors) {
  const path = 'joorchin/assets.json';
  if (!files.includes(path)) return;
  const declared = JSON.parse(readFileSync(join(root, path), 'utf8'));
  const allowed = new Set(Object.values(declared).map((asset) => asset.file));
  for (const asset of allowed) if (!files.includes(asset)) errors.push(`Declared image missing: ${asset}`);
  for (const file of files) {
    if (file.startsWith('public/images/') && /\.(?:png|jpe?g|gif|webp|avif)$/i.test(file) && !allowed.has(file))
      errors.push(`Image is not declared in assets.json: ${file}`);
    if (!/^src\/.+\.(?:[jt]sx?|css)$/.test(file) || trusted.files[file] || file === 'src/lib/images.ts') continue;
    const text = readFileSync(join(root, file), 'utf8');
    for (const match of text.matchAll(/["'`]\/?(?:\.\.?\/)*(?:public\/)?(images\/[A-Za-z0-9_./-]+\.(?:png|jpe?g|gif|webp|avif))/gi)) {
      if (!files.includes(`public/${match[1]}`)) errors.push(`Image reference has no file: ${file}: ${match[1]}`);
      else errors.push(`Use image(key) instead of a direct managed image path: ${file}`);
    }
  }
}

/** Read-only validation; never runs repository scripts or imports its config. */
export function validateRepositoryCompatibility(root, options = {}) {
  const errors = [];
  try {
    const files = filesUnder(root);
    if (!files.includes('package.json')) return ['package.json is required'];
    const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8'));
    const marker = 'joorchin/project.json';
    const declaration = files.includes(marker) ? JSON.parse(readFileSync(join(root, marker), 'utf8')) : null;
    if (declaration && declaration.contractVersion !== 1) errors.push('Unsupported repository contract version');
    if (!declaration && options.requireContract !== false) errors.push('joorchin/project.json is required for frontend source imports');
    if (declaration && options.expectedRuntime && (declaration.runtime || 'byf') !== options.expectedRuntime) errors.push(`Repository runtime does not match destination ${options.expectedRuntime} app`);
    checkRuntime(root, files, pkg, errors);
    if (declaration?.runtime === 'native') checkNative(root, files, pkg, declaration, errors);
    else if (declaration && declaration.runtime && declaration.runtime !== 'byf') errors.push('Unsupported repository runtime');
    if (declaration?.runtime === 'native') checkSdkWiring(root, files, pkg, errors);
    checkImages(root, files, errors);
  } catch (error) {
    errors.push(error instanceof Error ? error.message : String(error));
  }
  return errors;
}
