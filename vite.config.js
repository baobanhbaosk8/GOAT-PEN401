import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { mkdirSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

// GitHub Pages: mỗi lần build sẽ ghi bản web tĩnh vào thư mục docs/
// để trang chạy được ngay trên github.io mà không cần GitHub Actions
// hay cài Node.js lúc deploy.
// Cách bật: repo → Settings → Pages → Deploy from a branch → main → /docs.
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
  // Đường dẫn tương đối: chạy được ở cả gốc (user.github.io) lẫn thư mục con (user.github.io/ten-repo/).
  base: './',
  build: {
    outDir: 'docs',
    emptyOutDir: true,
    rollupOptions: {
      output: {
        // Tách dữ liệu bài học (từ vựng, ngữ pháp, bài đọc) khỏi mã giao diện
        // để mỗi tệp tải về nhỏ hơn và trình duyệt cache dữ liệu riêng.
        manualChunks(id) {
          if (id.includes('/src/data/')) return 'lesson-data';
        }
      }
    }
  }
});
