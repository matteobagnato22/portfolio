import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const sourceRoot = join(root, 'src');

function sourceFiles(directory, extensions = /\.(css|ts|tsx)$/) {
  const entries = readdirSync(directory, { withFileTypes: true });
  return entries.flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return sourceFiles(path, extensions);
    return extensions.test(entry.name) ? [path] : [];
  });
}

test('production source contains no page imagery or placeholder copy', () => {
  const files = sourceFiles(sourceRoot);
  const photos = sourceFiles(sourceRoot, /\.(png|jpe?g|webp|avif|gif)$/i);
  assert.deepEqual(photos, []);
  const source = files.map((path) => readFileSync(path, 'utf8')).join('\n');
  for (const forbidden of ['<img', 'ProductVisual', 'product-visual', 'case-image', 'imageAlt', 'visualLabel']) {
    assert.equal(source.includes(forbidden), false, `forbidden page imagery reference: ${forbidden}`);
  }
  assert.equal(source.includes('Visual placeholder'), false);
  assert.equal(source.includes('MediaPlaceholder'), false);
});

test('production contract keeps required public files and one package manager lockfile', () => {
  assert.equal(existsSync(join(root, 'package-lock.json')), true);
  assert.equal(existsSync(join(root, 'pnpm-lock.yaml')), false);
  assert.equal(existsSync(join(root, 'public', 'robots.txt')), true);
  assert.equal(existsSync(join(root, 'public', 'sitemap.xml')), true);
  assert.equal(existsSync(join(root, 'src', 'worker.ts')), true);
});

test('local Vite development keeps HMR middleware outside the Worker', () => {
  const viteConfig = readFileSync(join(root, 'vite.config.ts'), 'utf8');
  assert.match(viteConfig, /command === 'build'/);
  assert.match(viteConfig, /cloudflare\(\)/);
});

test('all user-facing source remains inside the dictionaries or structural components', () => {
  const source = sourceFiles(sourceRoot).map((path) => readFileSync(path, 'utf8')).join('\n');
  assert.match(source, /const it: Dictionary/);
  assert.match(source, /const en: Dictionary/);
  assert.match(source, /notFound:/);
  assert.doesNotMatch(source, /\.\.\.it/);
});

test('no accidental macOS metadata is part of the source tree', () => {
  const paths = sourceFiles(sourceRoot).map((path) => relative(root, path));
  assert.equal(paths.some((path) => path.includes('.DS_Store')), false);
});
