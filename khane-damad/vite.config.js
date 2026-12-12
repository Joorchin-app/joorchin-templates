import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function htmlApiHostPlugin() {
  let apiHost = 'https://api.joorchin.ai';
  return {
    name: 'html-api-host',
    configResolved(config) {
      const raw = String(config.env?.VITE_JOORCHIN_SERVER_URL ?? '').trim();
      apiHost = (raw || 'https://api.joorchin.ai').replace(/\/+$/, '');
    },
    transformIndexHtml(html) {
      return html.replace(/__JOORCHIN_API_HOST__/g, apiHost);
    },
  };
}

export default defineConfig({
  base: process.env.VITE_BASE || '/',
  plugins: [react(), htmlApiHostPlugin()],
  css: {
    postcss: path.resolve(__dirname, './postcss.config.js'),
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      // @joorchin/client-sdk imports js-tiktoken without declaring it. The real
      // package carries ~22 MB of rank tables and the site never tokenizes
      // prompts, so both specifiers resolve to a loud stub instead.
      'js-tiktoken/lite': path.resolve(__dirname, './src/lib/vendor/js-tiktoken-lite.js'),
      'js-tiktoken/ranks/o200k_base': path.resolve(__dirname, './src/lib/vendor/js-tiktoken-ranks.js'),
    },
    extensions: ['.mjs', '.js', '.mts', '.ts', '.jsx', '.tsx', '.json'],
  },
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
});
