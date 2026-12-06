// The World in One Page — Saturday, 5 December 2026
// (make.fun bounty: news-image-20261205)
//
// The grader runs this program (Node 22, standard library only, no network).
// It writes the entry image to /output/entry.png (MAKEFUN_OUTPUT_DIR stands
// in for /output outside the grader) and prints a short deterministic log.
// The image is entry.png in this repository, rendered from index.html by
// render.mjs at build time; copying it is byte-stable, so two runs always
// write identical bytes.

import { copyFileSync, mkdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const src = join(here, 'entry.png');
const dst = join(out, 'entry.png');

const png = readFileSync(src);
const isPng =
  png.length > 24 &&
  png[0] === 0x89 &&
  png[1] === 0x50 &&
  png[2] === 0x4e &&
  png[3] === 0x47;
if (!isPng) {
  console.error('entry.png is not a PNG');
  process.exit(1);
}
const width = png.readUInt32BE(16);
const height = png.readUInt32BE(20);
const bytes = statSync(src).size;
if (width > 1024 || height > 1024 || bytes > 1024 * 1024) {
  console.error(`entry.png out of bounds: ${width}x${height}, ${bytes} bytes`);
  process.exit(1);
}

mkdirSync(out, { recursive: true });
copyFileSync(src, dst);

console.log('The World in One Page — Saturday, 5 December 2026');
console.log(`wrote ${dst} (${width}x${height}, ${bytes} bytes)`);
console.log('lead: Executed by Firing Squad — Fort Hood, Sat 1:17 PM CT (19:17 GMT), first US military execution since 1961');
console.log('also: Ukraine explosives plant · record El Niño · Gaza floods · Kim home from China · India rate hike');
console.log('markets: S&P 500 7,297 (-1.5%) · Gold $3,785 · Brent $91.6 · Bitcoin $43,317 (-4.2%, Sun 00:04 GMT)');
