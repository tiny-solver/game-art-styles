// node scripts/images.mjs <folder of PNGs>: writes the full and small WebP of each style.
import sharp from 'sharp'; import { readdirSync } from 'node:fs'; import path from 'node:path';
const from = process.argv[2]; const out = new URL('../public/img/', import.meta.url).pathname;
await Promise.all(readdirSync(from).filter((f) => f.endsWith('.png')).map(async (f) => { const id = path.basename(f, '.png');
  await sharp(path.join(from, f)).resize(1536, 864, { fit: 'cover' }).webp({ quality: 82 }).toFile(`${out}${id}.webp`);
  await sharp(path.join(from, f)).resize(640, 360, { fit: 'cover' }).webp({ quality: 78 }).toFile(`${out}${id}-s.webp`); }));
