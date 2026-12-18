/* ============================================================
   Image optimiser

       node tools/optimize-images.mjs

   Originals are NEVER touched. This writes web-sized WebP copies
   alongside them:

     img/Mahmoud's Photo Gallery/x.png  →  img/_web/gallery/x.webp   (view)
                                          img/_web/gallery/x@thumb.webp
     Certificates/Coursera/y.jpg        →  Certificates/_web/Coursera/y.webp

   The site loads the WebP; "open original" still points at the
   untouched file. Re-run after adding images, then re-run the two
   manifest builders.
   ============================================================ */

import sharp from 'sharp';
import fs from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

/* Long-edge caps. A certificate has to stay readable; a gallery photo
   only has to look good in a ~940px frame. */
const VIEW_MAX   = 1800;
const THUMB_MAX  = 420;
const QUALITY    = 78;
const THUMB_Q    = 62;

const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.bmp']);

let inBytes = 0, outBytes = 0, made = 0, skipped = 0;

const mb = (n) => (n / 1048576).toFixed(1) + ' MB';

/** Only rebuild when the source is newer than the derivative. */
async function isStale(src, dest) {
  if (!existsSync(dest)) return true;
  const [a, b] = await Promise.all([fs.stat(src), fs.stat(dest)]);
  return a.mtimeMs > b.mtimeMs;
}

async function derive(src, dest, max, quality, { square = false, extract = null } = {}) {
  await fs.mkdir(path.dirname(dest), { recursive: true });

  const srcSize = (await fs.stat(src)).size;
  inBytes += srcSize;

  if (!(await isStale(src, dest))) {
    outBytes += (await fs.stat(dest)).size;
    skipped++;
    return;
  }

  let img = sharp(src, { failOn: 'none' }).rotate();   // honour EXIF orientation
  if (extract) img = img.extract(extract);              // a region of the photo, e.g. the face
  await img
    .resize(square
      ? { width: max, height: max, fit: 'cover', position: 'centre' }      // a thumbnail: the same crop the page makes
      : { width: max, height: max, fit: 'inside', withoutEnlargement: true })
    .webp({ quality, effort: 5 })
    .toFile(dest);

  outBytes += (await fs.stat(dest)).size;
  made++;
}

async function walk(dir) {
  const out = [];
  for (const e of await fs.readdir(dir, { withFileTypes: true })) {
    if (e.name.startsWith('.') || e.name === '_web') continue;
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...await walk(p));
    else if (IMAGE_EXT.has(path.extname(e.name).toLowerCase())) out.push(p);
  }
  return out;
}

async function run() {
  /* ── Photo gallery ─────────────────────────────────────── */
  const galleryDir = path.join(ROOT, 'img', "Mahmoud's Photo Gallery");
  if (existsSync(galleryDir)) {
    const files = await walk(galleryDir);
    console.log(`Photo gallery — ${files.length} image(s)`);
    for (const src of files) {
      const stem = path.basename(src, path.extname(src));
      const outDir = path.join(ROOT, 'img', '_web', 'gallery');
      await derive(src, path.join(outDir, `${stem}.webp`), VIEW_MAX, QUALITY);
      await derive(src, path.join(outDir, `${stem}@thumb.webp`), THUMB_MAX, THUMB_Q);
    }
  }

  /* ── Portrait — the hero image, so it has to be light ──── */
  const portrait = path.join(ROOT, 'img', 'img-mahmoud- april 2026.PNG');
  if (existsSync(portrait)) {
    console.log('Portrait      — 1 image');
    const outDir = path.join(ROOT, 'img', '_web');
    await derive(portrait, path.join(outDir, 'portrait.webp'), 900, 82);
    await derive(portrait, path.join(outDir, 'portrait@440.webp'), 440, 80);
  }

  /* ── Mahmoud AI — the launcher shows it on every page ──── */
  const mascot = path.join(ROOT, 'img', 'Mahmoud Bot.png');
  if (existsSync(mascot)) {
    console.log('Mascot        — 1 image');
    await derive(mascot, path.join(ROOT, 'img', '_web', 'mahmoud-bot.webp'), 600, 86);
  }

  /* ── The closing — he stands, hand raised, in the coded scene ── */
  const raise = path.join(ROOT, 'img', 'Mahmoud up hand without backgeound.png');
  if (existsSync(raise)) {
    console.log('Closing       — 1 image');
    await derive(raise, path.join(ROOT, 'img', '_web', 'closing-mahmoud.webp'), 1100, 84);
    await derive(raise, path.join(ROOT, 'img', '_web', 'closing-mahmoud@560.webp'), 560, 82);
  }

  /* ── People who wrote a recommendation — shown at 40px ─── */
  const people = ['dr_Mona.jpeg', 'Ahmed El-Gohary.png', 'Mina_Yousef.jpeg', 'Natalie Monged.png', 'Mirna.jpeg', 'Rahatara.png', 'Dr_Ibrahim.jpg', 'Dr_Islam.jpg', 'Nada.png', 'Mina.jpg', 'Nourhan Ahmed.jpg',
    'Rahma.jpg', 'Al_Hassan.M. Kamel.jpg', 'M_Nasser.jpg', 'Doaa.jpg', 'Moataz.jpg'];
  // A photo taken from further away is cropped to the face first, so it reads at 40px.
  const faces = { 'Mirna.jpeg': { left: 120, top: 40, width: 150, height: 150 } };
  const slug = (f) => f.toLowerCase().replace(/\.[^.]+$/, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  console.log(`Recommenders  — ${people.length} photo(s)`);
  for (const f of people) {
    const src = path.join(ROOT, 'img', f);
    if (existsSync(src)) await derive(src, path.join(ROOT, 'img', '_web', 'avatars', `${slug(f)}.webp`), 96, 82, { square: true, extract: faces[f] || null });
  }

  /* ── Degree documents — open as pop-ups from the About list: the BSc
        certificate, and the MSc completion letter (rendered from its PDF in
        Files/ with pdftoppm) until the MSc certificate itself is issued ── */
  const degrees = ['bsc-graduation-certificate-ar.jpg', 'msc-completion-letter.png', 'msc-cgpa-letter.png']
    .map((f) => path.join(ROOT, 'img', 'degree', f)).filter((f) => existsSync(f));
  console.log(`Degree        — ${degrees.length} image(s)`);
  for (const src of degrees) {
    const stem = path.basename(src, path.extname(src));
    await derive(src, path.join(ROOT, 'img', '_web', 'degree', `${stem}.webp`), VIEW_MAX, 88);
  }

  /* ── Certificates (images only; PDFs pass through) ─────── */
  const certDir = path.join(ROOT, 'Certificates');
  if (existsSync(certDir)) {
    const files = await walk(certDir);
    console.log(`Certificates  — ${files.length} image(s)`);
    for (const src of files) {
      const rel = path.relative(certDir, src);
      const stem = path.join(path.dirname(rel), path.basename(rel, path.extname(rel)));
      const outDir = path.join(certDir, '_web');
      await derive(src, path.join(outDir, `${stem}.webp`), VIEW_MAX, QUALITY);
      await derive(src, path.join(outDir, `${stem}@thumb.webp`), THUMB_MAX, THUMB_Q);
    }
  }

  console.log('');
  console.log(`  generated ${made}, reused ${skipped}`);
  console.log(`  originals  ${mb(inBytes)}`);
  console.log(`  web copies ${mb(outBytes)}`);
  if (inBytes) console.log(`  saving     ${(100 - (outBytes / inBytes) * 100).toFixed(1)}%`);
  console.log('\nNow re-run the manifest builders:');
  console.log('  node tools/build-photo-gallery.mjs && node tools/build-certificates.mjs');
}

run().catch((e) => { console.error(e); process.exit(1); });
