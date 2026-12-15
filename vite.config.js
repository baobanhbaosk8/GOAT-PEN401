import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages: every build also writes the site into docs/, so the page works
// immediately on github.io without waiting for a GitHub Actions run.
// Setup: repo -> Settings -> Pages -> Deploy from a branch -> main -> /docs.
function githubPagesNoJekyll() {
  let outDir = 'docs';
  return {
    name: 'github-pages-nojekyll',
    apply: 'build',
    configResolved(config) {
      outDir = resolve(config.root, config.build.outDir);
    },
    closeBundle() {
      mkdirSync(outDir, { recursive: true });
      writeFileSync(resolve(outDir, '.nojekyll'), '');
    }
  };
}

export default defineConfig({
  plugins: [react(), githubPagesNoJekyll()],
  // Relative paths keep the site working both at a domain root and in a repo subfolder.
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Keep lesson data (vocab, grammar, reading) in a separate chunk so the UI
        // bundle stays small and content updates do not invalidate the whole cache.
        manualChunks(id) {
          if (id.includes('/src/data/')) return 'lesson-data';
        }
      }
    }
  }
});
