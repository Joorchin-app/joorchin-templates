import { describe, expect, it } from 'bun:test';
import { updatePaths } from '../public/sandbox-hmr-notifier.js';

describe('sandbox HMR notifier', () => {
  it('reports unique updated and accepted source paths', () => {
    expect(
      updatePaths({
        updates: [
          { path: '/src/pages/Home.jsx', acceptedPath: '/src/pages/Home.jsx' },
          { path: '/src/index.css', acceptedPath: '/src/index.css' },
        ],
      }),
    ).toEqual(['/src/pages/Home.jsx', '/src/index.css']);
  });

  it('tolerates non-update events', () => {
    expect(updatePaths(undefined)).toEqual([]);
  });
});
