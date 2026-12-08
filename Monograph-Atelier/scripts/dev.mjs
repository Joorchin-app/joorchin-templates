#!/usr/bin/env node
/**
 * Dev launcher for `pnpm dev`.
 *
 * 1. Loads `.env.local` / `.env` into `process.env`. Vite parses those files for
 *    the browser bundle but does not export them to the Node process before the
 *    config runs, and the adapter + dev config read `process.env`. Shell
 *    exports win.
 * 2. Starts Vite with `vite.dev.config.js` (site-owned dev overrides: preview
 *    host allowlist and the `/api/v1` proxy to `VITE_JOORCHIN_SERVER_URL`).
 *
 * The hash-pinned platform configs (`vite.config.js`,
 * `vite.standalone.config.js`) stay untouched; production, exports and hosted
 * previews never use this file.
 */
import { existsSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { spawn } from 'node:child_process';

const projectRoot = resolve(import.meta.dirname, '..');

function loadEnvFiles(files) {
  for (const file of files) {
    const path = join(projectRoot, file);
    if (!existsSync(path)) continue;
    for (const line of readFileSync(path, 'utf8').split(/\r?\n/)) {
      const match = line.match(/^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
      if (!match) continue;
      const [, key, raw] = match;
      if (key in process.env) continue;
      process.env[key] = raw.replace(/^(['"])([\s\S]*)\1$/, '$2').trim();
    }
  }
}

loadEnvFiles(['.env.local', '.env']);

const viteBin = join(projectRoot, 'node_modules', 'vite', 'bin', 'vite.js');
const child = spawn(
  process.execPath,
  [viteBin, '--config', 'vite.dev.config.js', ...process.argv.slice(2)],
  { cwd: projectRoot, stdio: 'inherit', env: process.env },
);

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => child.kill(signal));
}
child.on('exit', (code, signal) => {
  process.exit(signal ? 0 : (code ?? 0));
});
