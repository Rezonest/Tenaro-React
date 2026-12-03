#!/usr/bin/env node
// Download or check the self-hosted copies of the site's images (no dependencies).
//
//   node scripts/images.mjs              print every remote URL
//   node scripts/images.mjs --download   download missing files into public/images/ (add --force to re-download)
//   node scripts/images.mjs --check      report missing files in public/images/ (exit code 1 if any)
//
// The list lives in src/data/images.js; files keep their original WordPress file name.

import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const { IMAGE_PATHS, UPLOADS } = await import(pathToFileURL(join(ROOT, 'src/data/images.js')).href);

const args = new Set(process.argv.slice(2));
const OUT = join(ROOT, 'public', 'images');
const localFile = (path) => join(OUT, path.split('/').pop());

if (args.has('--download')) {
  mkdirSync(OUT, { recursive: true });
  let ok = 0;
  let skipped = 0;
  const failed = [];
  for (const path of IMAGE_PATHS) {
    const dest = localFile(path);
    if (existsSync(dest) && !args.has('--force')) {
      skipped += 1;
      continue;
    }
    try {
      const res = await fetch(`${UPLOADS}/${path}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      writeFileSync(dest, Buffer.from(await res.arrayBuffer()));
      ok += 1;
      console.log(`saved  public/images/${path.split('/').pop()}`);
    } catch (err) {
      failed.push(`${path}: ${err.message}`);
    }
  }
  console.log(`\n${ok} downloaded, ${skipped} already present, ${failed.length} failed`);
  failed.forEach((f) => console.log(`FAILED ${f}`));
  process.exit(failed.length ? 1 : 0);
} else if (args.has('--check')) {
  const missing = IMAGE_PATHS.filter((p) => !existsSync(localFile(p)));
  missing.forEach((p) => console.log(`missing public/images/${p.split('/').pop()}`));
  console.log(`${IMAGE_PATHS.length - missing.length}/${IMAGE_PATHS.length} files present`);
  process.exit(missing.length ? 1 : 0);
} else {
  IMAGE_PATHS.forEach((p) => console.log(`${UPLOADS}/${p}`));
}
