// Shrinks the photos in src/assets so the site loads and scrolls smoothly.
//
//   1. npm install --save-dev sharp
//   2. node optimize-images.mjs
//
// - Originals are copied to ./assets-original first (nothing is lost).
// - Photos are resized (max 2000px wide for hero images, 1400px for the rest)
//   and saved as quality-80 JPGs. PNG photos become JPGs, and the imports in
//   src/data/sampleItems.js are updated to match.
// - Safe to run again (for example after adding new photos): it always works
//   from the saved originals, so photos are never compressed twice.

import fs from 'fs';
import path from 'path';
import sharp from 'sharp';

const ASSETS = 'src/assets';
const BACKUP = 'assets-original';
const SAMPLE_DATA = 'src/data/sampleItems.js';
const IMAGE_EXTS = ['.jpg', '.jpeg', '.png'];

const isImage = file => IMAGE_EXTS.includes(path.extname(file).toLowerCase());
const mb = bytes => (bytes / 1024 / 1024).toFixed(2) + ' MB';

fs.mkdirSync(BACKUP, { recursive: true });

// 1) back up originals the first time we see them.
//    A .jpg we made ourselves from a .png earlier is not an original, so skip it.
const backedUp = new Set(fs.readdirSync(BACKUP));
const pngBases = new Set(
  [...backedUp].filter(f => f.toLowerCase().endsWith('.png')).map(f => path.parse(f).name)
);

for (const file of fs.readdirSync(ASSETS).filter(isImage)) {
  const { name, ext } = path.parse(file);
  const madeFromPng = ext.toLowerCase() !== '.png' && pngBases.has(name);
  if (!backedUp.has(file) && !madeFromPng) {
    fs.copyFileSync(path.join(ASSETS, file), path.join(BACKUP, file));
  }
}

// 2) shrink every original into src/assets
const converted = []; // base names that used to be .png
let before = 0;
let after = 0;

for (const file of fs.readdirSync(BACKUP).filter(isImage)) {
  const { name, ext } = path.parse(file);
  const source = path.join(BACKUP, file);
  const maxWidth = name.toLowerCase().startsWith('hero') ? 2000 : 1400;

  const buffer = await sharp(source)
    .rotate() // respect the phone/camera orientation
    .flatten({ background: '#ffffff' }) // PNG transparency -> white
    .resize({ width: maxWidth, withoutEnlargement: true })
    .jpeg({ quality: 80, mozjpeg: true })
    .toBuffer();

  fs.writeFileSync(path.join(ASSETS, name + '.jpg'), buffer);

  if (ext.toLowerCase() === '.png') {
    const oldPng = path.join(ASSETS, file);
    if (fs.existsSync(oldPng)) fs.unlinkSync(oldPng);
    converted.push(name);
  }

  const originalSize = fs.statSync(source).size;
  before += originalSize;
  after += buffer.length;
  console.log(`${file.padEnd(24)} ${mb(originalSize).padStart(9)}  ->  ${mb(buffer.length).padStart(8)}`);
}

// 3) point the code at the new .jpg names for anything that used to be a .png
if (converted.length && fs.existsSync(SAMPLE_DATA)) {
  let code = fs.readFileSync(SAMPLE_DATA, 'utf8');
  for (const name of converted) code = code.replaceAll(`${name}.png`, `${name}.jpg`);
  fs.writeFileSync(SAMPLE_DATA, code);
  console.log(`\nUpdated ${SAMPLE_DATA}: ${converted.join(', ')} now point to .jpg files`);
}

console.log(`\nTotal: ${mb(before)}  ->  ${mb(after)}`);
