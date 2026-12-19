import { defineConfig } from 'vite';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');

export default defineConfig({
  root,
  resolve: {
    alias: Object.fromEntries(
      ['components', 'helpers', 'hooks', 'icons', 'types', 'styles'].map(
        (name) => [name, resolve(root, 'src', name)]
      )
    ),
  },
  build: {
    lib: {
      entry: resolve(root, 'src/index.ts'),
      formats: ['es', 'cjs'],
      fileName: (format) => (format === 'es' ? 'index.mjs' : 'index.cjs'),
      cssFileName: 'styles',
    },
    cssCodeSplit: false,
    rollupOptions: {
      external: [
        /^react(?:-dom)?(?:\/|$)/,
        /^@floating-ui\//,
        /^vaul(?:\/|$)/,
        /^motion(?:\/|$)/,
      ],
      onwarn(warning, warn) {
        if (warning.code === 'MODULE_LEVEL_DIRECTIVE') return;
        warn(warning);
      },
      output: {
        // The entire kit uses client React components and context in Next.js.
        banner: "'use client';",
      },
    },
  },
});
