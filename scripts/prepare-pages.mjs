import { cpSync, existsSync, readdirSync, rmSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const exportDir = resolve(root, 'out');
const generatedDirectories = new Set(['404', '_next', '_not-found', 'en', 'fonts', 'media']);
const generatedFiles = new Set(['.nojekyll', '404.html', 'icon.svg', 'index.html', 'index.txt', 'robots.txt', 'sitemap.xml']);
const isExportEntry = (name) => generatedDirectories.has(name) || generatedFiles.has(name) || name.startsWith('__next.');

for (const required of ['.nojekyll', 'index.html', 'en/index.html', '_next/static']) {
  if (!existsSync(resolve(exportDir, required))) {
    throw new Error(`Incomplete Next.js export: out/${required} is missing.`);
  }
}

const entries = readdirSync(exportDir);
const unexpected = entries.filter((name) => !isExportEntry(name));
if (unexpected.length) throw new Error(`Unexpected entries in out/: ${unexpected.join(', ')}`);

// This repository publishes main at its root. Remove stale export artifacts before replacing them.
for (const entry of readdirSync(root, { withFileTypes: true })) {
  if (!isExportEntry(entry.name)) continue;
  const target = resolve(root, entry.name);
  if (dirname(target) !== resolve(root)) throw new Error(`Invalid export destination: ${target}`);
  rmSync(target, { recursive: entry.isDirectory(), force: true });
}

for (const name of entries) {
  cpSync(resolve(exportDir, name), resolve(root, name), { recursive: true });
}

console.log('GitHub Pages export copied to the repository root.');
