import js from "@eslint/js";
import tseslint from "typescript-eslint";

/**
 * Lint gate for the TypeScript source. The project previously had no linter
 * at all, so unused imports and unsafe patterns could only be caught by
 * reading the code. Keep this intentionally small: recommended rules only.
 */
export default tseslint.config(
  { ignores: ["dist/**", "node_modules/**", "joorchin/**"] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    files: ["src/**/*.{ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      parserOptions: {
        ecmaFeatures: { jsx: true },
      },
    },
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
);
