#!/usr/bin/env node
// Make web copies of full-size photo exports for one series.
//
//   npm run import-photos -- <series-slug> <folder-with-exports>
//   e.g. npm run import-photos -- pouring-rain photo-originals/random_msk_august2026_jpg
//
// For every JPEG/PNG/WebP/TIFF in the folder it writes src/assets/photos/<series-slug>/<name>.jpg:
// at most 2560 px on the long side, auto-rotated, sRGB, and with ALL metadata removed (no GPS, no camera data).
// Existing copies are skipped. The full-size exports stay where they are; keep them in photo-originals/
// (git-ignored) so they never enter the git history.
//
// It then prints YAML `photos:` entries in shooting order (EXIF DateTimeOriginal) to paste into
// src/content/series/<series-slug>.md. Layout follows the shape: landscape = full width, two portraits
// of the same shape in a row = half + half, a portrait without a matching neighbour = center (70 %).
// Alt text and place stay [placeholders] for the owner to fill in; the date comes from the camera.
import { readdir, mkdir, access } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const MAX = 2560;
const QUALITY = 82;

const [slug, src] = process.argv.slice(2);
if (!slug || !src) {
  console.error('Usage: npm run import-photos -- <series-slug> <folder-with-exports>');
  process.exit(1);
}
const outDir = path.join('src/assets/photos', slug);
await mkdir(outDir, { recursive: true });

/** Reads EXIF DateTimeOriginal (0x9003), falling back to DateTime (0x0132), from a raw TIFF/EXIF buffer. */
function exifDate(buf) {
  if (!buf) return null;
  let o = buf.indexOf('Exif\0\0') === 0 ? 6 : 0;
  const le = buf.toString('ascii', o, o + 2) === 'II';
  const u16 = (p) => (le ? buf.readUInt16LE(o + p) : buf.readUInt16BE(o + p));
  const u32 = (p) => (le ? buf.readUInt32LE(o + p) : buf.readUInt32BE(o + p));
  const ifd = (start) => {
    const tags = {};
    const n = u16(start);
    for (let i = 0; i < n; i++) {
      const e = start + 2 + i * 12;
      tags[u16(e)] = { type: u16(e + 2), count: u32(e + 4), value: u32(e + 8) };
    }
    return tags;
  };
  const str = (t) => t && buf.toString('ascii', o + t.value, o + t.value + t.count - 1);
  try {
    const ifd0 = ifd(u32(4));
    const exif = ifd0[0x8769] ? ifd(ifd0[0x8769].value) : {};
    const s = str(exif[0x9003]) || str(ifd0[0x0132]);
    const m = s && s.match(/^(\d{4}):(\d\d):(\d\d) (\d\d):(\d\d):(\d\d)/);
    return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5], +m[6]) : null;
  } catch {
    return null;
  }
}

const files = (await readdir(src)).filter((f) => /\.(jpe?g|png|webp|tiff?)$/i.test(f));
const photos = [];
for (const f of files) {
  const input = path.join(src, f);
  const meta = await sharp(input).metadata();
  const rotated = (meta.orientation ?? 1) >= 5;
  const w = rotated ? meta.height : meta.width;
  const h = rotated ? meta.width : meta.height;
  const name = path.parse(f).name.toLowerCase().replace(/[^a-z0-9-]+/g, '-') + '.jpg';
  const out = path.join(outDir, name);
  const exists = await access(out).then(() => true, () => false);
  if (!exists) {
    await sharp(input)
      .rotate()
      .resize({ width: MAX, height: MAX, fit: 'inside', withoutEnlargement: true })
      .toColourspace('srgb')
      .jpeg({ quality: QUALITY, mozjpeg: true })
      .toFile(out); // sharp writes no metadata unless asked to
  }
  photos.push({ name, date: exifDate(meta.exif), w, h, skipped: exists });
}
photos.sort((a, b) => (a.date ?? 0) - (b.date ?? 0) || a.name.localeCompare(b.name));

// Layout by shape.
const portrait = (p) => p.h > p.w;
const sameShape = (a, b) => Math.abs(a.w / a.h - b.w / b.h) < 0.03;
for (let i = 0; i < photos.length; i++) {
  const p = photos[i];
  const next = photos[i + 1];
  if (!portrait(p)) p.layout = 'full';
  else if (next && portrait(next) && sameShape(p, next)) (p.layout = next.layout = 'half'), i++;
  else p.layout = 'center';
}

const pad = (n) => String(n).padStart(2, '0');
const fmt = (d) => (d ? `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${d.getFullYear()}` : '[date]');
console.error(`${photos.length} photos -> ${outDir} (${photos.filter((p) => p.skipped).length} already there)\n`);
console.log('photos:');
for (const p of photos) {
  console.log(`  - src: ../../assets/photos/${slug}/${p.name}`);
  console.log(`    alt: '[Describe the photo]'`);
  console.log(`    place: '[Place]'`);
  console.log(`    date: '${fmt(p.date)}'`);
  console.log(`    layout: ${p.layout}`);
}
