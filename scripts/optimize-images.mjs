// Resize/recompress everything in public/images in place (keeps filenames so no
// code changes are needed). A file is only replaced when the result is smaller.
// Usage: node scripts/optimize-images.mjs
import sharp from 'sharp';
import { readdir, stat, writeFile, readFile } from 'node:fs/promises';
sharp.cache(false);
import path from 'node:path';

const DIR = 'public/images';
const MAX_W = 1920;
let before = 0, after = 0;

for (const name of await readdir(DIR, { recursive: true })) {
  const file = path.join(DIR, name);
  const ext = path.extname(name).toLowerCase();
  if (!['.jpg', '.jpeg', '.png', '.webp'].includes(ext)) continue;
  const { size } = await stat(file);
  before += size;
  let img = sharp(await readFile(file), { failOn: 'none' }).rotate().resize({ width: MAX_W, withoutEnlargement: true });
  if (ext === '.png') img = img.png({ compressionLevel: 9, palette: true, quality: 85 });
  else if (ext === '.webp') img = img.webp({ quality: 78 });
  else img = img.jpeg({ quality: 78, mozjpeg: true });
  const buf = await img.toBuffer();
  if (buf.length < size) { await writeFile(file, buf); after += buf.length; }
  else after += size;
}

// Social share image (1200x630) for Open Graph / schema.
await sharp(await readFile(path.join(DIR, 'homeGallery1.jpg'))).resize(1200, 630, { fit: 'cover' })
  .jpeg({ quality: 80, mozjpeg: true }).toFile(path.join(DIR, 'og-image.jpg'));

const mb = (n) => (n / 1048576).toFixed(1) + ' MB';
console.log(`images: ${mb(before)} -> ${mb(after)}`);
