import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const dist = join(root, 'dist');
const indexHtml = join(dist, 'index.html');
const notFoundHtml = join(dist, '404.html');

if (!existsSync(indexHtml)) {
  console.error('copy-spa-404: dist/index.html missing. Run vite build first.');
  process.exit(1);
}

mkdirSync(dirname(notFoundHtml), { recursive: true });
copyFileSync(indexHtml, notFoundHtml);
console.log('copy-spa-404: wrote dist/404.html for GitHub Pages SPA refresh.');
