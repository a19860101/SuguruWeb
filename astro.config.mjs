import { safeLinks } from './src/markdown.js';
import { defineConfig } from 'astro/config';
import { cp, lstat } from 'node:fs/promises';
import { basename } from 'node:path';

export default defineConfig({
  output: 'static',
  build: { format: 'file' }, // Keep the original .html links and query strings.
  markdown: {
    smartypants: false,
    rehypePlugins: [safeLinks],
    shikiConfig: { theme: 'github-light' },
    remarkRehype: { allowDangerousHtml: false },
  },
  integrations: [{
    name: 'suguru-materials',
    hooks: {
      // Keep the original Markdown download paths and slide-relative assets.
      'astro:build:done': async ({ dir }) => {
        for (const folder of ['notes', 'slides']) {
          await cp(folder, new URL(folder, dir), {
            recursive: true,
            filter: async (path) => {
              if (basename(path).startsWith('.')) return false;
              const info = await lstat(path);
              if (info.isDirectory()) return true;
              if (!info.isFile()) return false;
              return folder === 'slides' || !/\.html?$/i.test(path);
            },
          });
        }
      },
    },
  }],
});
