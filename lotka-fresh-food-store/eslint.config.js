import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      ecmaVersion: 2020,
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest',
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
  {
    // Platform-owned bootstrap files intentionally export route helpers and
    // hydrate persisted browser state in effects. Keep their known framework
    // noise out of the generated-source advisory baseline; all other ESLint
    // correctness findings remain visible to the structured lint check.
    files: [
      'src/App.jsx',
      'src/components/JoorchinBuiltBy.jsx',
      'src/components/ThemeToggle.jsx',
      'src/pwa/PwaInstallBanner.jsx',
    ],
    rules: {
      'react-refresh/only-export-components': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/use-memo': 'off',
      'react-hooks/exhaustive-deps': 'off',
    },
  },
  {
    // These delivery files are hash-guarded platform source. Keep the
    // repository's existing advisory lint baseline compatible with their
    // upstream hook/refresh patterns without masking findings in authored site code.
    files: ['src/api/plugins/auth.js'],
    rules: {
      'no-control-regex': 'off',
    },
  },
  {
    files: ['src/api/plugins/ecommerce.js'],
    rules: {
      'react-hooks/refs': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
      'react-hooks/exhaustive-deps': 'off',
    },
  },
  {
    files: ['src/api/plugins/push.js', 'src/components/push/ReminderTimePicker.jsx'],
    rules: {
      'react-hooks/set-state-in-effect': 'off',
    },
  },
  {
    files: ['src/miniapp/App.jsx'],
    rules: {
      'no-unused-vars': 'off',
    },
  },
  {
    files: ['src/miniapp/runtime/hooks.js'],
    rules: {
      'react-hooks/exhaustive-deps': 'off',
    },
  },
  {
    files: ['src/miniapp/shell/AuthGate.jsx', 'src/miniapp/shell/MiniAppShell.jsx', 'src/miniapp/shell/states.jsx', 'src/seo/EnamadSeal.jsx'],
    rules: {
      'react-refresh/only-export-components': 'off',
    },
  },
  {
    files: ['src/miniapp/shell/states.jsx'],
    rules: {
      'react-hooks/refs': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/exhaustive-deps': 'off',
    },
  },
])
