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
    // Platform-owned bootstrap, SDK, push, miniapp, and SEO files are hash-pinned
    // in joorchin/contracts/native-scaffold.json and must stay byte-identical.
    // Keep their known framework/SDK lint noise out of the site lint baseline;
    // all site-owned code remains fully checked.
    files: [
      'src/App.jsx',
      'src/api/**/*.js',
      'src/components/JoorchinBuiltBy.jsx',
      'src/components/ThemeToggle.jsx',
      'src/components/push/**/*.jsx',
      'src/miniapp/**/*.{js,jsx}',
      'src/pwa/PwaInstallBanner.jsx',
      'src/seo/EnamadSeal.jsx',
    ],
    linterOptions: {
      reportUnusedDisableDirectives: 'off',
    },
    rules: {
      'no-control-regex': 'off',
      'no-empty': 'off',
      'no-unused-vars': 'off',
      'react-refresh/only-export-components': 'off',
      'react-hooks/refs': 'off',
      'react-hooks/preserve-manual-memoization': 'off',
      'react-hooks/set-state-in-effect': 'off',
      'react-hooks/use-memo': 'off',
      'react-hooks/exhaustive-deps': 'off',
    },
  },
])
