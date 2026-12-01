/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly string: unknown;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
